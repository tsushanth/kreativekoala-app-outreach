import { test } from 'node:test';
import assert from 'node:assert/strict';
import { draftTemplatedEmail, templateBody, ASK, OFFER } from '../src/templateDraft';
import { draftProblems } from '../src/draft';

const app = { key: 'voxkey', name: 'VoxKey', packageId: 'com.voxkey.ime', playUrl: 'https://play.google.com/store/apps/details?id=com.voxkey.ime', category: 'voice dictation keyboard', oneLiner: "VoxKey is a voice dictation keyboard for Android with a Wispr-style floating bubble — talk anywhere you'd type, in any app.", targeting: { queries: [], subreddits: [] } };
const web = { ...app, key: 'simplyapply', name: 'SimplyApply', platform: 'web' as const, playUrl: 'https://simplyappl.ai', oneLiner: 'SimplyApply autofills job applications on Greenhouse, Lever and Ashby from a saved profile.' };
const dossier = { summary: 'A blog reviewing Android productivity apps.', hook: 'Its roundup of voice typing apps for writers.', covers: ['Android apps'] };
const reply = (o: object) => (() => JSON.stringify(o)) as never;

test('the body is the fixed product sentence, the link, the approved ask and offer, signed Sushanth', () => {
  const b = templateBody(app, 'We noticed your roundup of voice typing apps for writers.');
  assert.ok(b.startsWith('Hi there,\n\nWe noticed your roundup'));
  assert.ok(b.includes("VoxKey is a voice dictation keyboard for Android with a Wispr-style floating bubble, talk anywhere you'd type, in any app."));
  assert.ok(b.includes('\n\nAndroid: https://play.google.com/store/apps/details?id=com.voxkey.ime\n\n'));
  assert.ok(b.includes(`${ASK} ${OFFER}`));
  assert.ok(b.endsWith('\n\nSushanth'));
  assert.ok(!/[^\x00-\x7f]/.test(b));
});
test('a web app is linked as a site, never as a Google Play listing', () => {
  const b = templateBody(web, null);
  assert.ok(b.includes('\n\nWeb app: https://simplyappl.ai\n\n'));
  assert.ok(!/Google Play|Android:/.test(b));
});
test('the model only supplies the subject and a sourced hook; the draft passes the harness checks', () => {
  const d = draftTemplatedEmail({ contactName: 'Blog', domain: 'blog.example.com', dossier }, app, reply({ subject: 'VoxKey, a voice keyboard for Android', hook: 'We noticed your roundup of voice typing apps for writers.' }));
  assert.deepEqual(draftProblems(d, app), []);
  assert.equal(d.subject, 'VoxKey, a voice keyboard for Android');
});
test('a hook that is not a "We noticed" restatement, or has no verified fact behind it, is dropped', () => {
  const noFact = draftTemplatedEmail({ contactName: 'Blog', dossier: null }, app, reply({ subject: 'VoxKey for your readers', hook: 'We noticed you love apps.' }));
  assert.ok(!/We noticed/.test(noFact.body));
  const off = draftTemplatedEmail({ contactName: 'Blog', dossier }, app, reply({ subject: 'VoxKey for your readers', hook: 'Your site is the best in the world.' }));
  assert.ok(!/best in the world/.test(off.body));
});
test('invalid model output is an error, not a draft', () => {
  assert.throws(() => draftTemplatedEmail({ contactName: 'x', dossier }, app, (() => 'nope') as never));
});
