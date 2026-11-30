import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';

process.env.OUTREACH_BASE_DIR = mkdtempSync(join(tmpdir(), 'kk-test-'));
const { checkCandidateSite, findSearchCandidates } = await import('../src/discovery');
const { decodeCfEmail, extractEmails, isOwnHost, pickBest } = await import('../src/contactPages');

const page = (status: number, text = '') => async () => ({ ok: status >= 200 && status < 300, status, text });
const longMedia = `<html>${'<p>latest app review and newsletter</p>'.repeat(40)}</html>`;
const longPlain = `<html>${'<p>recipes for pasta</p>'.repeat(60)}</html>`;

test('site check: bot wall is blocked, not non-media', async () => {
  assert.equal(await checkCandidateSite('a.example', page(403), 0), 'blocked');
  assert.equal(await checkCandidateSite('a.example', page(429), 0), 'blocked');
});
test('site check: missing site is unreachable, a real media page passes, other pages are not media', async () => {
  assert.equal(await checkCandidateSite('a.example', page(404), 0), 'unreachable');
  assert.equal(await checkCandidateSite('a.example', page(200, longMedia), 0), 'media');
  assert.equal(await checkCandidateSite('a.example', page(200, longPlain), 0), 'not_media');
  assert.equal(await checkCandidateSite('a.example', page(200, 'tiny'), 0), 'not_media');
});
test('site check: a transient failure is retried before giving up', async () => {
  let calls = 0;
  const flaky = async () => (++calls < 2 ? { ok: false, status: 0, text: '' } : { ok: true, status: 200, text: longMedia });
  assert.equal(await checkCandidateSite('a.example', flaky, 0), 'media');
  assert.equal(calls, 2);
  calls = -10;
  assert.equal(await checkCandidateSite('b.example', flaky, 0), 'unreachable');
});

test('search: splits verified, blocked, unreachable and non-media candidates, and remembers the bad ones', async () => {
  const app = { key: 'x', name: 'X', packageId: 'p', playUrl: 'u', category: 'c', oneLiner: 'o', targeting: { queries: ['q1'], subreddits: [] } };
  const found = [
    { name: 'Good', website: 'https://good.example', blurb: 'reviews apps' },
    { name: 'Walled', website: 'https://walled.example' },
    { name: 'Gone', website: 'https://gone.example' },
    { name: 'Recipes', website: 'https://recipes.example' },
    { name: 'Store', website: 'https://play.google.com/x' },
  ];
  const verdicts: Record<string, 'media' | 'blocked' | 'unreachable' | 'not_media'> = { 'good.example': 'media', 'walled.example': 'blocked', 'gone.example': 'unreachable', 'recipes.example': 'not_media' };
  let checks = 0;
  const check = async (d: string) => { checks++; return verdicts[d]; };
  const r = await findSearchCandidates(app, 1, () => false, check, () => found);
  assert.deepEqual(r.candidates.map((c) => c.domain), ['good.example']);
  assert.deepEqual(r.blocked, ['walled.example']);
  assert.deepEqual(r.unreachable, ['gone.example']);
  assert.deepEqual(r.rejected, ['recipes.example']);
  assert.equal(r.raw, 5);
  assert.equal(checks, 4);
  const again = await findSearchCandidates(app, 1, () => false, check, () => found);
  assert.equal(checks, 5, 'only the verified domain is fetched again; the three bad ones come from the cache');
  assert.equal(again.blocked.length, 1);
});

test('contacts: Cloudflare-protected addresses are decoded', () => {
  const key = 0x42;
  const hex = [key, ...[...'hello@blog.example'].map((c) => c.charCodeAt(0) ^ key)].map((n) => n.toString(16).padStart(2, '0')).join('');
  assert.equal(decodeCfEmail(hex), 'hello@blog.example');
  assert.deepEqual(extractEmails(`<a class="__cf_email__" data-cfemail="${hex}">[email&#160;protected]</a>`, 'blog.example'), ['hello@blog.example']);
  assert.equal(decodeCfEmail('zz'), null);
});
test('contacts: press@ is wanted, third-party and platform addresses are not', () => {
  assert.deepEqual(extractEmails('write press@apps.example or someone@gmail.com or noreply@apps.example', 'apps.example'), ['press@apps.example']);
  assert.equal(pickBest(['info@apps.example', 'press@apps.example']), 'press@apps.example');
  assert.equal(isOwnHost('example.com', 'blog.example.com'), true);
  assert.equal(isOwnHost('medium.com', 'someone.medium.com'), false);
  assert.equal(isOwnHost('gmail.com', 'example.com'), false);
});
