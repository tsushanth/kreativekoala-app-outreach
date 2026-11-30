import { test } from 'node:test';
import assert from 'node:assert/strict';
import { draftProblems } from '../src/draft';
import { loadApps } from '../src/apps';
import { isAppBlockedDomain } from '../src/region';
import { parseSkipList } from '../tools/import-skip-domains';

const mm = loadApps().find((a) => a.key === 'meetingmind')!;
const words = (n: number) => Array.from({ length: n }, (_, i) => `word${i}`).join(' ');
const draft = (extra: string, subject = 'Meeting Mind for Android') => ({ subject, body: `Hi there,\n\n${words(95)} ${extra} Would you take a look?\n\nSushanth` });

test('meetingmind keeps the rules its retired sender enforced', () => {
  assert.deepEqual(draftProblems(draft(''), mm), []);
  for (const bad of ['It is private.', 'Strong privacy for all.', 'Unlimited recording.', 'Works on Windows too.', 'Better than the rest.', 'Fully encrypted.', 'A bot-free option.', 'It will save you time.']) {
    assert.ok(draftProblems(draft(bad), mm).some((p) => p.startsWith('forbidden term')), bad);
  }
});
test('the extra rules apply to meetingmind only', () => {
  const other = loadApps().find((a) => a.key === 'voxkey')!;
  assert.deepEqual(draftProblems(draft('It is private.'), other), []);
});
test('the shared rules still apply to meetingmind (Android only, no first person, ASCII)', () => {
  assert.ok(draftProblems(draft('Also on iPhone.'), mm).includes('mentions iOS/Apple'));
  assert.ok(draftProblems(draft('I made it.'), mm).includes('first person singular'));
  assert.ok(draftProblems(draft('Café.'), mm).includes('non-ASCII character'));
});
test('meetingmind keeps its old restricted-TLD list and no longer searches for privacy', () => {
  assert.ok(isAppBlockedDomain('news.example.co.uk', mm.blockTlds));
  assert.ok(isAppBlockedDomain('blog.example.CA', mm.blockTlds));
  assert.ok(!isAppBlockedDomain('blog.example.com', mm.blockTlds));
  assert.ok(!isAppBlockedDomain('blog.example.uk', undefined));
  assert.ok(!mm.targeting.queries.some((q) => /privacy/i.test(q)));
});
test('skip list parsing: comments, reasons, www and duplicates', () => {
  const got = parseSkipList('# header\nfoo.com | competitor\nWWW.Bar.io|dormant | site\n\nfoo.com | again\nnodot\nhttps://baz.net/x | z\n');
  assert.deepEqual(got, [
    { domain: 'foo.com', reason: 'competitor' },
    { domain: 'bar.io', reason: 'dormant | site' },
    { domain: 'baz.net', reason: 'z' },
  ]);
});
