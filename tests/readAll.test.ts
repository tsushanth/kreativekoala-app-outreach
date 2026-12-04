import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';

process.env.OUTREACH_BASE_DIR = mkdtempSync(join(tmpdir(), 'kk-test-'));
const { readAll } = await import('../src/readAll');
const { runAppDiscovery } = await import('../src/pipeline');
const { loadApps } = await import('../src/apps');

type Row = Record<string, unknown>;
// Answers like the real API: at most `max` rows per request and no sign that more were cut. `failOn` fails the n-th request to a table.
function fakeDb(tables: Record<string, Row[]>, opts: { max?: number; failOn?: { table: string; request: number } } = {}) {
  const requests: Record<string, number> = {};
  const inserts: Row[] = [];
  const from = (table: string) => {
    let rows = [...(tables[table] ?? [])];
    let limit = Infinity;
    const q: Record<string, unknown> = {};
    const chain = () => q;
    Object.assign(q, {
      select: chain, eq: chain, like: chain, is: chain, not: chain, in: chain, update: chain,
      gt: (c: string, v: string) => { rows = rows.filter((r) => String(r[c]) > v); return q; },
      order: (c: string) => { rows.sort((a, b) => (String(a[c]) < String(b[c]) ? -1 : 1)); return q; },
      limit: (n: number) => { limit = n; return q; },
      insert: (r: Row) => { inserts.push(r); return q; },
      then: (res: (v: unknown) => unknown, rej?: (e: unknown) => unknown) => {
        const n = (requests[table] = (requests[table] ?? 0) + 1);
        const failed = opts.failOn?.table === table && opts.failOn.request === n;
        return Promise.resolve(failed ? { data: null, error: { message: 'connection reset' } } : { data: rows.slice(0, Math.min(limit, opts.max ?? 1000)), count: 0, error: null }).then(res, rej);
      },
    });
    return q;
  };
  return { db: { from } as never, inserts, requests };
}

const T = 'calldesk_outreach_suppressions';
const list = Array.from({ length: 2300 }, (_, i) => ({ email: `a${String(i).padStart(6, '0')}@x.example` }));

test('reads all of a list longer than one response, also with a lower server cap', async () => {
  for (const max of [1000, 300]) assert.equal((await readAll(fakeDb({ [T]: list }, { max }).db, T, 'email', 'email')).length, 2300);
});
test('a failed later page throws instead of returning part of the list', async () => {
  await assert.rejects(readAll(fakeDb({ [T]: list }, { failOn: { table: T, request: 3 } }).db, T, 'email', 'email'), /could not read the whole list/);
});

const lead = { id: 'L1', company_name: 'Stopped', domain: 'optedout.example', contact_email: 'owner@optedout.example', status: 'new', replied_at: null, research: null, location: null, description: null };
const tables = () => ({ calldesk_outreach_leads: [lead], calldesk_outreach_messages: [], [T]: [...list, { email: 'owner@optedout.example' }] });
const run = (db: never) => runAppDiscovery(db, loadApps()[0], { searchQueriesPerDay: 0, enrichLimit: 0, researchLimit: 0, draftLimit: 5, dryRun: false, shouldStop: () => false });

test('nothing is drafted to an address that opted out past the first 1,000 rows', async () => {
  const f = fakeDb(tables());
  const summary = await run(f.db);
  assert.equal(summary.draftsReady, 1);
  assert.equal(summary.draftsCreated, 0);
  assert.deepEqual(f.inserts, []);
});
test('nothing is drafted when the opt-out list cannot be read to the end', async () => {
  const f = fakeDb(tables(), { failOn: { table: T, request: 2 } });
  await assert.rejects(run(f.db), /could not read the whole list calldesk_outreach_suppressions/);
  assert.deepEqual(f.inserts, []);
});
