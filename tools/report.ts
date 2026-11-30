// Read-only funnel report for the app-outreach harness. Prints counts per app from
// calldesktech's outreach tables (leads + messages). Never writes.
// Usage (on the mini):  set -a; . ~/.kreativekoala-outreach/env; set +a; node_modules/.bin/tsx tools/report.ts
import { createClient } from '@supabase/supabase-js';

async function main() {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_KEY) throw new Error('SUPABASE_URL / SUPABASE_SERVICE_KEY not set');
  const db = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY, { auth: { persistSession: false } });

  const leads: any[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await db.from('calldesk_outreach_leads')
      .select('product,status,contact_status,fit,region_blocked,researched_at,created_at')
      .like('product', 'kreativekoala:%').range(from, from + 999);
    if (error) throw new Error(error.message);
    leads.push(...(data ?? []));
    if (!data || data.length < 1000) break;
  }
  const msgs: any[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await db.from('calldesk_outreach_messages')
      .select('product,status,created_at,sent_at').like('product', 'kreativekoala:%').range(from, from + 999);
    if (error) throw new Error(error.message);
    msgs.push(...(data ?? []));
    if (!data || data.length < 1000) break;
  }

  const by = <T,>(rows: T[], key: (r: T) => string) => rows.reduce<Record<string, number>>((m, r) => { const k = key(r); m[k] = (m[k] ?? 0) + 1; return m; }, {});
  console.log('LEADS total', leads.length);
  const apps = [...new Set(leads.map((l) => l.product))].sort();
  for (const p of apps) {
    const L = leads.filter((l) => l.product === p);
    const ready = L.filter((l) => l.status === 'new' && l.contact_status === 'found' && !l.region_blocked && l.researched_at && ['high', 'medium', 'unclear'].includes(l.fit));
    const M = msgs.filter((m) => m.product === p);
    console.log(`${p}: leads=${L.length} status=${JSON.stringify(by(L, (l) => l.status))} contact=${JSON.stringify(by(L, (l) => String(l.contact_status)))} fit=${JSON.stringify(by(L, (l) => String(l.fit)))} readyToDraft=${ready.length} messages=${JSON.stringify(by(M, (m) => m.status))}`);
  }
  console.log('MESSAGES total', msgs.length, JSON.stringify(by(msgs, (m) => m.status)));
  const last = msgs.map((m) => m.created_at).sort().slice(-1)[0];
  console.log('latest kreativekoala message created_at', last);
  const sent = msgs.filter((m) => m.sent_at);
  console.log('messages with sent_at', sent.length);
}
main().catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1); });
