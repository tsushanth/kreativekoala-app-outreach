import { cliComplete, extractJson } from './llm';
import type { AppConfig } from './apps';
import { publicName, publicUrl } from './apps';
import type { Dossier } from './research';
import { asciify, draftProblems, SIGNATURE, type Draft, type DraftInput } from './draft';

// Template mode (DRAFT_MODE=template, default off). The model writes only the subject and ONE sentence about the recipient's own site, taken from the
// verified dossier. Everything that states a fact about the product is fixed text: the app's one-liner from apps.json, the store or site link, and an
// ask and an offer in wording that was already approved and sent. The calldesktech auto approval mode (src/lib/outreach/auto/contentCheck.ts) accepts
// exactly such sentences: a sourced observation, the approved product sentence, a polite ask. A free-form paraphrase of the product would be blocked there.

export const ASK = 'Would you be open to trying it and, if it fits your coverage, mentioning it?';
export const OFFER = 'Happy to send screenshots or answer any questions if that helps.';

function oneSentence(s: string): string {
  const t = asciify(s).replace(/\s+/g, ' ').trim().replace(/^["']|["']$/g, '');
  const first = t.match(/^[^.?!]+[.?!]?/)?.[0].trim() ?? '';
  return /[.?!]$/.test(first) ? first : `${first}.`;
}

export function templateBody(app: AppConfig, hook: string | null): string {
  // A bare link line ("Android: <Play link>" or "Web app: <site>"): no sentence about the product that could drift from the approved wording.
  const link = app.platform === 'web' ? `Web app: ${publicUrl(app)}` : `Android: ${publicUrl(app)}`;
  const name = publicName(app);
  const product = asciify(app.oneLiner).replace(/\s+-\s+/g, ', ').replace(/\s*\.?\s*$/, '.');
  return ['Hi there,', ...(hook ? [hook] : []), product.startsWith(name) ? product : `${name}: ${product}`, link, `${ASK} ${OFFER}`, SIGNATURE].join('\n\n');
}

export function draftTemplatedEmail(input: DraftInput, app: AppConfig, ask = cliComplete): Draft {
  const d: Pick<Dossier, 'summary' | 'covers' | 'hook'> | null | undefined = input.dossier;
  const fact = d ? [d.hook, d.summary].filter(Boolean)[0] : null;
  const prompt = [
    `You write the opening of a short pitch email from the founders of KreativeKoalaSolutions LLC about ${publicName(app)} (${app.category}) to ${input.contactName}${input.domain ? ` (${input.domain})` : ''}.`,
    fact ? `One verified fact from their own site: ${fact}` : 'You have no verified fact about their site.',
    'Reply with ONLY a JSON object {"subject": string, "hook": string | null}.',
    'subject: 6-10 words, plain ASCII, mentions the app by name, no "Re:" or "Fwd:", no exclamation marks.',
    'hook: ONE sentence beginning "We noticed" that restates ONLY the verified fact above, in plain words, no flattery, no numbers, no mention of our product. null when there is no verified fact.',
    'Never use the words I, me or my. No emojis. No markdown fences.',
  ].join('\n');
  const parsed = extractJson<{ subject: string; hook: string | null }>(ask(prompt, { maxTurns: 2 }), 'object');
  if (!parsed || typeof parsed.subject !== 'string') throw new Error('Template draft reply was not valid JSON');
  const hook = fact && typeof parsed.hook === 'string' && /^We noticed\b/.test(asciify(parsed.hook)) ? oneSentence(parsed.hook) : null;
  const draft = { subject: asciify(parsed.subject).trim(), body: templateBody(app, hook) };
  const problems = draftProblems(draft, app);
  if (problems.length) throw new Error(`template draft rejected by checks: ${problems.join(', ')}`);
  return draft;
}
