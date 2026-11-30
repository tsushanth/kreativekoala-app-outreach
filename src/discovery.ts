import { cliComplete, extractJson } from './llm';
import { hostOf } from './findDomain';
import { politeFetchText, sleep } from './http';
import { readFileSync, writeFileSync } from 'fs';
import { homedir } from 'os';
import { join } from 'path';
import { platformNoun, type AppConfig } from './apps';

// Finds press/reviewer/community contacts for one app: tech/category blogs,
// YouTubers who review this kind of app, niche newsletters, subreddit/community
// curators. The model only proposes candidates; nothing is trusted until the
// candidate's own site is fetched and actually looks like media/a creator/a
// community, not an app-store listing or a competitor's own site.

export interface SearchCandidate {
  name: string;
  domain: string;
  location: string | null;
  blurb: string | null;
}

const SKIP_HOSTS = [
  'play.google.com', 'apps.apple.com', 'apple.com', 'google.com', 'reddit.com', 'youtube.com', 'facebook.com',
  'twitter.com', 'x.com', 'instagram.com', 'linkedin.com', 'wikipedia.org', 'amazon.com', 'microsoft.com',
];

const PROMPT = (query: string, app: AppConfig) => `Search the web for: ${query}

I'm looking for press/media outlets, independent bloggers, YouTubers, newsletter curators, app-roundup or app-directory sites that accept app submissions, and community or subreddit maintainers (only when they have their own site) who write about or list ${app.category} apps and might want to review or mention a new ${platformNoun(app)} called ${app.name} (${app.oneLiner}). Small and independent sites that publish a contact or submission address are better than huge outlets. I am NOT looking for the app stores themselves, competing apps, or big generic tech news sites with no reviewer contact.

Return ONLY a JSON array (at most 10 items) of objects with keys: name (the outlet/creator/newsletter name), website (their own homepage or channel/about page URL, taken from the search results), location (if shown, else null), blurb (one factual sentence about what they cover, from their own site). Only include ones you actually saw in the search results. Use at most 4 web searches, then answer immediately. No commentary, no markdown fences.`;

async function runQuery(query: string, app: AppConfig): Promise<unknown[]> {
  return extractJson<unknown[]>(cliComplete(PROMPT(query, app), { tools: 'WebSearch', maxTurns: 14, timeoutMs: 300_000 }), 'array') ?? [];
}

const LOOKS_LIKE_MEDIA = /(review|blog|editor|press|contact|subscribe|newsletter|channel|about us|write for us|submission|youtube)/i;

// Why a candidate site was not accepted. Before this split every failure was reported as "non-media":
// on 2026-11-30 a re-check of the 446 domains rejected that way showed 141 bot walls (HTTP 403), 128 that
// now pass (timeouts and resets under load), 41 non-existent domains the model made up, and only 32 that
// are really not media. 'blocked' and 'unreachable' sites are skipped but never counted as non-media.
export type SiteCheck = 'media' | 'not_media' | 'blocked' | 'unreachable';
export type Fetcher = (url: string, timeoutMs?: number) => Promise<{ ok: boolean; status: number; text: string }>;

const BOT_WALL = new Set([401, 403, 429, 451, 520, 521, 522, 523, 524, 525, 526, 530]);

function classify(res: { ok: boolean; status: number; text: string }): SiteCheck | 'retry' {
  if (res.ok) return res.text.length >= 500 && LOOKS_LIKE_MEDIA.test(res.text.slice(0, 200_000)) ? 'media' : 'not_media';
  if (BOT_WALL.has(res.status)) return 'blocked';
  if (res.status === 404 || res.status === 410) return 'unreachable';
  return 'retry'; // status 0 (timeout, reset, DNS, TLS) or 5xx: may be transient
}

export async function checkCandidateSite(domain: string, fetcher: Fetcher = politeFetchText, pauseMs = 1500): Promise<SiteCheck> {
  const urls = [`https://${domain}`, `https://${domain}`, `https://www.${domain}`];
  for (let i = 0; i < urls.length; i++) {
    if (i > 0) await sleep(pauseMs);
    const verdict = classify(await fetcher(urls[i], 12000));
    if (verdict !== 'retry') return verdict;
  }
  return 'unreachable';
}

// Remembers domains that cannot be used (bot wall, unreachable, not media) so every run does not fetch them again.
const CACHE_DAYS = 14;
const CACHE_PATH = join(process.env.OUTREACH_BASE_DIR || join(homedir(), '.kreativekoala-outreach'), 'site-check-cache.json');
type CacheEntry = { verdict: SiteCheck; at: number };
function loadCache(): Record<string, CacheEntry> {
  try { return JSON.parse(readFileSync(CACHE_PATH, 'utf8')); } catch { return {}; }
}
function saveCache(cache: Record<string, CacheEntry>) {
  try { writeFileSync(CACHE_PATH, JSON.stringify(cache)); } catch { /* best effort */ }
}

export interface SearchResult {
  candidates: SearchCandidate[];
  errors: string[];
  raw: number;
  rejected: string[]; // fetched fine, does not look like media
  blocked: string[]; // site refuses automated requests (HTTP 403/429/5xx walls)
  unreachable: string[]; // does not exist or does not answer
}

export async function findSearchCandidates(
  app: AppConfig,
  perDay: number,
  shouldStop: () => boolean = () => false,
  check: (domain: string) => Promise<SiteCheck> = checkCandidateSite,
  complete: (query: string, app: AppConfig) => Promise<unknown[]> | unknown[] = runQuery,
): Promise<SearchResult> {
  const errors: string[] = [];
  let raw = 0;
  const byDomain = new Map<string, SearchCandidate>();
  // Rotate the query window every 20 minutes (not once a day) so repeated runs in a burst cover different queries instead of
  // re-running the same few; a query is never run twice within one call.
  const slot = Math.floor(Date.now() / 1_200_000);
  const queries = [...new Set(Array.from({ length: perDay }, (_, i) => app.targeting.queries[(slot * perDay + i) % app.targeting.queries.length]))];

  for (const query of queries) {
    if (shouldStop()) break;
    try {
      const found = await complete(query, app);
      raw += found.length;
      for (const entry of found) {
        const item = entry as { name?: unknown; website?: unknown; location?: unknown; blurb?: unknown };
        if (typeof item.name !== 'string' || typeof item.website !== 'string') continue;
        const domain = hostOf(item.website);
        if (!domain || SKIP_HOSTS.some((h) => domain === h || domain.endsWith(`.${h}`))) continue;
        if (byDomain.has(domain)) continue;
        byDomain.set(domain, {
          name: item.name.trim().slice(0, 120),
          domain,
          location: typeof item.location === 'string' ? item.location.trim().slice(0, 120) : null,
          blurb: typeof item.blurb === 'string' ? item.blurb.trim().slice(0, 400) : null,
        });
      }
    } catch (error) {
      errors.push(`search "${query}": ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  const verified: SearchCandidate[] = [];
  const rejected: string[] = [];
  const blocked: string[] = [];
  const unreachable: string[] = [];
  const cache = loadCache();
  const cutoff = Date.now() - CACHE_DAYS * 86_400_000;
  for (const candidate of byDomain.values()) {
    if (shouldStop()) break;
    const cached = cache[candidate.domain];
    let verdict: SiteCheck;
    if (cached && cached.at > cutoff) verdict = cached.verdict;
    else {
      verdict = await check(candidate.domain);
      if (verdict !== 'media') cache[candidate.domain] = { verdict, at: Date.now() };
    }
    if (verdict === 'media') verified.push(candidate);
    else if (verdict === 'blocked') blocked.push(candidate.domain);
    else if (verdict === 'unreachable') unreachable.push(candidate.domain);
    else rejected.push(candidate.domain);
  }
  saveCache(cache);
  return { candidates: verified, errors, raw, rejected, blocked, unreachable };
}
