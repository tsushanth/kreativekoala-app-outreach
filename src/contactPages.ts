import { politeFetchText, sleep } from './http';

// Looks for a publicly listed contact email on the agency's OWN website
// (homepage, /contact, /about). No paid enrichment, no guessing addresses.
// Honors robots.txt for the paths it requests. A page with only a form
// yields status 'form_only' so a human can use the form instead.

export interface ContactResult {
  status: 'found' | 'form_only' | 'none';
  email: string | null;
  sourceUrl: string | null;
}

const EMAIL_RE = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
// 'press' is not junk here: for media outreach press@ / editor@ / tips@ are the intended inboxes.
const JUNK_LOCALPARTS = ['noreply', 'no-reply', 'donotreply', 'privacy', 'abuse', 'postmaster', 'webmaster', 'unsubscribe', 'legal', 'careers', 'jobs'];
const JUNK_DOMAINS = ['example.com', 'sentry.io', 'wixpress.com', 'godaddy.com', 'domain.com', 'email.com', 'yourdomain.com'];
const PREFERRED = ['press', 'editor', 'editors', 'editorial', 'submissions', 'submit', 'tips', 'partners', 'partnership', 'partnerships', 'advertise', 'hello', 'hi', 'contact', 'info', 'team', 'support', 'sales'];
const IMAGE_EXT = /\.(png|jpe?g|gif|svg|webp|avif)$/i;

function disallowedPaths(robots: string): string[] {
  const out: string[] = [];
  let applies = false;
  for (const raw of robots.split('\n')) {
    const line = raw.split('#')[0].trim();
    if (!line) continue;
    const idx = line.indexOf(':');
    if (idx < 0) continue;
    const key = line.slice(0, idx).trim().toLowerCase();
    const value = line.slice(idx + 1).trim();
    if (key === 'user-agent') applies = value === '*';
    else if (applies && key === 'disallow' && value) out.push(value);
  }
  return out;
}

// Cloudflare "email protection" hides addresses as data-cfemail="<hex>" (first byte is the XOR key) or in
// /cdn-cgi/l/email-protection#<hex> links; the page shows "[email protected]" instead of the address.
export function decodeCfEmail(hex: string): string | null {
  if (!/^[0-9a-f]{4,}$/i.test(hex) || hex.length % 2) return null;
  const key = parseInt(hex.slice(0, 2), 16);
  let out = '';
  for (let i = 2; i < hex.length; i += 2) out += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16) ^ key);
  return /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(out) ? out : null;
}

function withCfEmails(html: string): string {
  const found: string[] = [];
  for (const m of html.matchAll(/data-cfemail="([0-9a-f]+)"|email-protection#([0-9a-f]+)/gi)) {
    const email = decodeCfEmail(m[1] || m[2]);
    if (email) found.push(email);
  }
  return found.length ? `${html}\n${found.join(' ')}` : html;
}

// The address host counts as "the site's own" when it is the site's domain or a parent/sub domain of it
// (blog.example.com listing hello@example.com). Third-party addresses (gmail, a PR agency) never count.
const SHARED_PLATFORMS = new Set(['medium.com', 'substack.com', 'wordpress.com', 'blogspot.com', 'beehiiv.com', 'ghost.io', 'tumblr.com', 'github.io', 'wixsite.com', 'netlify.app', 'vercel.app', 'carrd.co', 'notion.site', 'weebly.com', 'squarespace.com']);
export function isOwnHost(host: string, domain: string): boolean {
  const h = host.replace(/^www\./, '');
  const d = domain.replace(/^www\./, '');
  if (h === d || h.endsWith(`.${d}`)) return true;
  return d.endsWith(`.${h}`) && !SHARED_PLATFORMS.has(h);
}

export function extractEmails(html: string, domain: string): string[] {
  const decoded = withCfEmails(html).replace(/&#64;|&commat;|\[at\]|\(at\)/gi, '@');
  const found = new Set<string>();
  for (const m of decoded.match(EMAIL_RE) || []) {
    const email = m.toLowerCase().replace(/^mailto:/, '');
    if (IMAGE_EXT.test(email)) continue;
    const [local, host] = email.split('@');
    if (!host || JUNK_DOMAINS.some((d) => host.endsWith(d))) continue;
    if (JUNK_LOCALPARTS.some((j) => local.startsWith(j))) continue;
    found.add(email);
  }
  // Only accept addresses on the agency's own domain, never a third party's.
  return [...found].filter((e) => isOwnHost(e.split('@')[1], domain));
}

export function pickBest(emails: string[]): string | null {
  if (!emails.length) return null;
  for (const p of PREFERRED) {
    const hit = emails.find((e) => e.split('@')[0] === p);
    if (hit) return hit;
  }
  return emails[0];
}

export async function findContact(domain: string): Promise<ContactResult> {
  const base = `https://${domain}`;
  const robots = await politeFetchText(`${base}/robots.txt`, 6000);
  const blocked = robots.ok ? disallowedPaths(robots.text) : [];
  const allowed = (path: string) => !blocked.some((b) => b === '/' || path.startsWith(b));

  let sawForm = false;
  for (const path of ['/contact', '/contact-us', '/about', '/about-us', '/write-for-us', '/advertise', '/submit', '/press', '/']) {
    if (!allowed(path)) continue;
    const url = `${base}${path}`;
    const res = await politeFetchText(url);
    await sleep(800);
    if (!res.ok) continue;

    const email = pickBest(extractEmails(res.text, domain));
    if (email) return { status: 'found', email, sourceUrl: url };
    if (/<form[\s>]/i.test(res.text)) sawForm = true;
  }
  return { status: sawForm ? 'form_only' : 'none', email: null, sourceUrl: null };
}
