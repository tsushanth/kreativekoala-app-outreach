// One-off, idempotent: turn an app's old "never email these" list (lines of `domain | reason`) into DEAD leads for that
// app, which is how this harness already remembers sites it must not pitch (the lead index matches on domain, and only
// status='new' leads are ever drafted). Writes only calldesk_outreach_leads. It never touches calldesk_outreach_suppressions
// (those mean unsubscribe or bounce), messages, or any other app's leads.
// Dry run by default. Usage (on the mini):
//   set -a; . ~/.kreativekoala-outreach/env; set +a
//   node_modules/.bin/tsx tools/import-skip-domains.ts meetingmind ~/.mm-outreach/skip_domains.txt          # preview
//   node_modules/.bin/tsx tools/import-skip-domains.ts meetingmind ~/.mm-outreach/skip_domains.txt --apply  # write
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';

export interface SkipEntry { domain: string; reason: string }

export function parseSkipList(text: string): SkipEntry[] {
  const seen = new Set<string>();
  const out: SkipEntry[] = [];
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const [d, ...rest] = line.split('|');
    const domain = d.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/.*$/, '');
    if (!domain || !domain.includes('.') || seen.has(domain)) continue;
    seen.add(domain);
    out.push({ domain, reason: rest.join('|').trim() || 'on the old skip list' });
  }
  return out;
}

async function main() {
  const [appKey, file, flag] = process.argv.slice(2);
  if (!appKey || !file) throw new Error('usage: import-skip-domains.ts <app-key> <skip-file> [--apply]');
  const apply = flag === '--apply';
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_KEY) throw new Error('SUPABASE_URL / SUPABASE_SERVICE_KEY not set');
  const db = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY, { auth: { persistSession: false } });
  const product = `kreativekoala:${appKey}`;
  const entries = parseSkipList(readFileSync(file, 'utf8'));
  let inserted = 0, retired = 0, already = 0, failed = 0;
  for (const { domain, reason } of entries) {
    const { data: found, error } = await db.from('calldesk_outreach_leads').select('id,status').eq('product', product).eq('domain', domain);
    if (error) { console.log(`ERROR ${domain}: ${error.message}`); failed++; continue; }
    const detail = `Skip list (retired sender): ${reason}`.slice(0, 300);
    if (found && found.length) {
      const live = found.filter((l) => l.status === 'new');
      if (!live.length) { console.log(`already known (${found.map((l) => l.status).join(',')}): ${domain}`); already++; continue; }
      console.log(`${apply ? 'retire' : 'would retire'} new lead: ${domain}`);
      if (apply) await db.from('calldesk_outreach_leads').update({ status: 'dead', signal_detail: detail, updated_at: new Date().toISOString() }).in('id', live.map((l) => l.id));
      retired++;
      continue;
    }
    console.log(`${apply ? 'insert dead' : 'would insert dead'}: ${domain} (${reason})`);
    if (apply) {
      const { error: e2 } = await db.from('calldesk_outreach_leads').insert({
        company_name: domain, domain, product, source_key: `kk:${appKey}:${domain}`, status: 'dead',
        signal_source: 'skip-list', signal_detail: detail, region_blocked: false, last_seen_at: new Date().toISOString(),
      });
      if (e2 && !/duplicate key/i.test(e2.message)) { console.log(`ERROR insert ${domain}: ${e2.message}`); failed++; continue; }
    }
    inserted++;
  }
  console.log(JSON.stringify({ apply, entries: entries.length, inserted, retired, already, failed }));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main().catch((e) => { console.error(e); process.exit(1); });
