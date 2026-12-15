import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';
import { execSync } from 'child_process';
import { homedir } from 'os';
import { join } from 'path';
import { createClient } from '@supabase/supabase-js';
import { loadApps } from '../../src/apps';
import { runAppDiscovery } from '../../src/pipeline';
import { pruneTranscripts } from '../../src/pruneTranscripts';

// One bounded discovery pass across ALL configured apps (apps.json), invoked
// by launchd. Loops every app so quota is spent broadly across the whole
// portfolio rather than draining on one app first. Same guard shape as the
// calldesktech and SimplyApply Mac mini harnesses:
//   STOP file      -> run nothing (touch ~/.kreativekoala-outreach/STOP)
//   hard ceilings  -> per-app enrich/research/draft caps, plus a shared
//                     pending-drafts ceiling across all products
//   soft deadline  -> winds down cleanly (default 45 min; override for the
//                     "spend quota now" burst window via OUTREACH_DEADLINE_MIN)
//   disk floor     -> skips if under 400 MB free
// Sending stays a manual approval in calldesktech's /admin/outreach/queue
// (product filter) — this harness only ever creates leads and drafts.

const BASE = join(homedir(), '.kreativekoala-outreach');
const STOP = join(BASE, 'STOP');
const RUNS = join(BASE, 'runs.jsonl');
const MIN_FREE_MB = 400;
const dryRun = process.env.DRY_RUN === '1';

const clamp = (v: unknown, max: number, fallback: number) => {
  const n = Number(v);
  return Math.min(max, Math.max(0, Number.isFinite(n) ? Math.floor(n) : fallback));
};

function freeMb(): number {
  try { return Math.floor(Number(execSync("df -k / | awk 'NR==2 {print $4}'").toString().trim()) / 1024); } catch { return Infinity; }
}

async function main(): Promise<number> {
  mkdirSync(BASE, { recursive: true });
  const stamp = new Date().toISOString();
  if (existsSync(STOP)) { console.log(`[${stamp}] STOP file present, not running`); return 0; }
  if (!dryRun) {
    // Before the disk check, so a full disk can recover. Never a reason to fail the run.
    try {
      const { sessions, bytes } = pruneTranscripts();
      if (sessions) console.log(`[${stamp}] deleted ${sessions} old Claude transcripts (${Math.round(bytes / 1e6)} MB)`);
    } catch (error) { console.error('transcript cleanup failed:', error); }
  }
  const free = freeMb();
  if (free < MIN_FREE_MB) { console.error(`[${stamp}] only ${free} MB free (< ${MIN_FREE_MB}), skipping run`); return 2; }
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_KEY) { console.error('SUPABASE_URL / SUPABASE_SERVICE_KEY not set'); return 2; }

  const startedAt = Date.now();
  const deadlineMs = clamp(process.env.OUTREACH_DEADLINE_MIN, 120, 45) * 60_000;
  const stop = () => existsSync(STOP) || Date.now() - startedAt > deadlineMs;

  const db = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY, { auth: { persistSession: false } });
  const apps = loadApps();
  const only = process.env.OUTREACH_APP_KEY; // for testing one app at a time
  // Apps left out of the continuous loop. gaugemint: has its own batch and bounce guard. meetingmind used to be left out
  // because a separate daily sender (com.mm.outreach.daily) sent its mail without per-message approval; that sender is
  // retired (2026-11-30), so MeetingMind drafts go to the owner's queue like every other app.
  // OUTREACH_EXCLUDE_APPS overrides the default (set it to an empty value to include everything).
  const excluded = new Set((process.env.OUTREACH_EXCLUDE_APPS ?? 'gaugemint').split(',').map((x) => x.trim()).filter(Boolean));
  const included = (process.env.OUTREACH_APPS ?? '').split(',').map((x) => x.trim()).filter(Boolean); // optional worker subset
  // Least-recently-run first. The old fixed order (rotated once a day) let the first apps use the whole deadline every
  // run, so later apps starved; with a per-app timestamp every app gets its turn regardless of how long a run lasts.
  const lastRunPath = join(BASE, 'last-run.json');
  let lastRun: Record<string, string> = {};
  try { lastRun = JSON.parse(readFileSync(lastRunPath, 'utf8')); } catch { /* first run */ }
  const pool = only ? apps.filter((a) => a.key === only) : apps.filter((a) => !excluded.has(a.key) && (!included.length || included.includes(a.key)));
  const targets = [...pool].sort((x, y) => (lastRun[x.key] ?? '').localeCompare(lastRun[y.key] ?? ''));

  const opts = {
    searchQueriesPerDay: clamp(process.env.OUTREACH_SEARCH_QUERIES_PER_APP, 6, 3),
    enrichLimit: clamp(process.env.OUTREACH_ENRICH_LIMIT_PER_APP, 15, 5),
    researchLimit: clamp(process.env.OUTREACH_RESEARCH_LIMIT_PER_APP, 10, 3),
    draftLimit: clamp(process.env.OUTREACH_DRAFT_LIMIT_PER_APP, 10, 2),
    dryRun,
    shouldStop: stop,
  };

  const results = [];
  for (const app of targets) {
    if (stop()) { console.log('deadline/STOP reached, winding down'); break; }
    console.log(`[${new Date().toISOString()}] --- ${app.name} (${app.key}) ---`);
    try {
      const summary = await runAppDiscovery(db, app, opts);
      results.push(summary);
      console.log(JSON.stringify(summary));
      if (!dryRun) {
        // Re-read so a second worker's updates (other apps) are not overwritten.
        let latest: Record<string, string> = {};
        try { latest = JSON.parse(readFileSync(lastRunPath, 'utf8')); } catch { /* none yet */ }
        latest[app.key] = new Date().toISOString();
        writeFileSync(lastRunPath, JSON.stringify(latest));
      }
    } catch (error) {
      console.error(`app ${app.key} crashed:`, error);
      results.push({ app: app.key, crashed: true, error: error instanceof Error ? error.message : String(error) });
    }
  }

  const line = { at: stamp, dryRun, seconds: Math.round((Date.now() - startedAt) / 1000), apps: results };
  appendFileSync(RUNS, JSON.stringify(line) + '\n');
  console.log(JSON.stringify(line, null, 1));
  return results.some((r) => 'crashed' in r) ? 1 : 0;
}

main().then((code) => process.exit(code)).catch((error) => { console.error('harness crashed:', error); process.exit(1); });
