import { test } from 'node:test';
import assert from 'node:assert/strict';
import { asciify, draftProblems, tidyBody, SIGNATURE } from '../src/draft';

const app = { key: 'x', name: 'X', packageId: 'p', playUrl: 'https://play.google.com/store/apps/details?id=p', category: 'c', oneLiner: 'o', targeting: { queries: [], subreddits: [] } };
const words = (n: number) => Array.from({ length: n }, (_, i) => `word${i}`).join(' ');
const ok = { subject: 'A voice keyboard for Android', body: `Hi there,\n\n${words(95)} Would you take a look?\n\nSushanth` };

test('a clean draft passes', () => assert.deepEqual(draftProblems(ok, app), []));
test('signature is Sushanth only', () => {
  assert.equal(SIGNATURE, 'Sushanth');
  assert.ok(tidyBody('Hi there,\n\nBody.\n\nSushanth & Deepika\nKreativeKoalaSolutions LLC').endsWith('Body.\n\nSushanth'));
});
test('asciify removes em dashes, curly quotes and ellipsis', () => {
  assert.equal(asciify('a — b “q” it’s…'), 'a - b "q" it\'s...');
  assert.ok(!/[^\x00-\x7f]/.test(asciify('café → ok')));
});
test('the standing outreach rules are enforced', () => {
  const bad = (body: string, subject = ok.subject) => draftProblems({ subject, body: `${ok.body}\n${body}` }, app);
  assert.ok(bad('Also on iPhone.').includes('mentions iOS/Apple'));
  assert.ok(bad('Our team needs H1B sponsorship.').includes('immigration wording'));
  assert.ok(bad('Over 10,000 users love it.').includes('numeric claim'));
  assert.ok(bad('I built this.').includes('first person singular'));
  assert.ok(bad('It is not ready yet.').includes('volunteered caveat'));
  assert.ok(bad('Great news!').includes('exclamation mark'));
  assert.ok(bad('Hello {{name}}').includes('placeholder text'));
  assert.ok(bad('', 'Café app').includes('non-ASCII character'));
  assert.ok(draftProblems({ subject: 's', body: 'too short' }, app).some((p) => p.startsWith('length')));
});
