import { cliComplete, extractJson } from './llm';
import type { AppConfig } from './apps';
import { publicName, publicUrl, platformNoun, platformFact } from './apps';
import type { Dossier } from './research';
import { draftTemplatedEmail } from './templateDraft';

// Drafts a short first-touch pitch email to a press/reviewer/community contact
// about one app. Facts the model may state come only from the app's own
// apps.json entry (name, one-liner, link) plus, if present, the ONE verified
// hook from research.ts — never invented user counts, ratings, or press quotes.

export interface DraftInput {
  contactName: string;
  domain?: string | null;
  location?: string | null;
  description?: string | null;
  dossier?: Pick<Dossier, 'summary' | 'covers' | 'hook'> | null;
}

export interface Draft {
  subject: string;
  body: string;
}

const systemPrompt = (app: AppConfig) => `You write short, specific, honest first-touch pitch emails from the founders of KreativeKoalaSolutions LLC to press, bloggers, YouTubers, or newsletter curators, about one of the company's products (a ${platformNoun(app)}).

Rules:
- State ONLY the app facts given (name, one-liner, platform, link). Describe the product only as the platform fact says (never call a web app an Android/iOS/mobile app). Never invent user counts, ratings, revenue, awards, or press coverage.
- Personalize with one concrete detail about the recipient's own site/channel/coverage, without flattery.
- One clear, low-friction ask: review it, mention it, or just try it — never demand coverage.
- Offer to answer questions or provide more info (screenshots, a build) if useful; do not promise a specific promo code or payment.
- No hype words, no emojis, no exclamation marks.
- Write in the first person plural ("we", "us", "our"). Never use "I", "me" or "my", and never introduce yourselves by name or title.
- Do NOT write a sign-off or signature; one is added automatically.
- Any sentence that asks something must end with a question mark.
- Plain ASCII only: no em dashes, en dashes, curly quotes or ellipsis characters; use a plain hyphen or a full stop instead.
- Never mention iOS, iPhone, iPad, the App Store or Apple; the product is only offered on the platform stated in the app facts.
- Be positive and respectful about other apps and companies. Never compare unfavorably, never criticize, and do not name competing products.
- Do not state or imply anything about the founders' employer, visa, immigration or personal circumstances.
- No numbers about users, downloads, ratings, revenue or growth; no awards, rankings or quotes from anyone.
- Do not say the product is unfinished, early or limited, and do not promise dates, discounts or promo codes.${app.forbiddenHint ? `\n- Never say or imply: ${app.forbiddenHint}.` : ''}`;

// Owner rule: sign "Sushanth" only. The legal entity name and postal address come from the footer the sender adds.
export const SIGNATURE = 'Sushanth';

const ASCII_MAP: Record<string, string> = {
  '\u2014': ' - ', '\u2013': '-', '\u2018': "'", '\u2019': "'", '\u201a': "'", '\u201c': '"', '\u201d': '"', '\u201e': '"',
  '\u2026': '...', '\u00a0': ' ', '\u2022': '-', '\u00b7': '-', '\u2192': '->', '\u200b': '', '\u00d7': 'x',
};
export function asciify(text: string): string {
  return text.replace(/[^\x00-\x7f]/g, (c) => ASCII_MAP[c] ?? '').replace(/ {2,}/g, ' ').replace(/ - - /g, ' - ');
}

// Mechanical checks every draft must pass before it is saved for the owner's review (the owner's standing outreach rules).
export function draftProblems(draft: Draft, app?: AppConfig): string[] {
  const text = `${draft.subject}\n${draft.body}`;
  const problems: string[] = [];
  if (/[^\x00-\x7f]/.test(text)) problems.push('non-ASCII character');
  if (/\u2014|\u2013/.test(text) || /--/.test(draft.subject)) problems.push('dash');
  if (/!/.test(text)) problems.push('exclamation mark');
  if (/\b(ios|iphone|ipad|app store|apple|testflight)\b/i.test(text)) problems.push('mentions iOS/Apple');
  if (/\b(h-?1b|visa|immigra\w*|sponsorship|green card)\b/i.test(text)) problems.push('immigration wording');
  if (/\b(I|I'm|I've|I'd|I'll|my|me)\b/.test(draft.body)) problems.push('first person singular');
  if (/\b\d[\d,.]*\s?(k|m|\+)?\s*(users|downloads|installs|reviews|ratings|customers|subscribers|stars)\b/i.test(text)) problems.push('numeric claim');
  if (/\b(award|awarded|best-in-class|#1|number one|trusted by|loved by|featured (in|by))\b/i.test(text)) problems.push('unbacked claim');
  if (/\b(not ready|coming soon|early access|beta)\b/i.test(text)) problems.push('volunteered caveat');
  if (/\{\{|\[\[|\bTODO\b|lorem|undefined|\bnull\b|\[(name|your)[^\]]*\]/i.test(text)) problems.push('placeholder text');
  for (const term of app?.forbiddenTerms ?? []) {
    if (new RegExp(term, 'i').test(text)) problems.push(`forbidden term for this app: ${term}`);
  }
  if (!draft.subject.trim() || draft.subject.length > 120) problems.push('bad subject');
  const words = draft.body.split(/\s+/).filter(Boolean).length;
  if (words < 50 || words > 220) problems.push(`length ${words} words`);
  return problems;
}

export function tidyBody(body: string): string {
  const lines = body.trim().split('\n');
  const signoff = /^(best|regards|kind regards|thanks|thank you|cheers|sincerely|warmly|best regards)[,.]?$|^sushanth\b.*$|^deepika\b.*$|^(co-?)?founders?\b.*$|^kreative\s?koala.*$|^--+$/i;
  while (lines.length && (lines[lines.length - 1].trim() === '' || signoff.test(lines[lines.length - 1].trim()))) lines.pop();
  let b = lines.join('\n').trim();
  b = b.replace(/((?:Would|Could|Can|Are|Do|Is|Might)\b[^.?!\n]*)\.(\s*)$/gm, '$1?$2');
  return `${b}\n\n${SIGNATURE}`;
}

export function draftPitchEmail(input: DraftInput, app: AppConfig): Draft {
  // DRAFT_MODE=template: the model writes only the subject and one sourced sentence about the recipient; the product text is fixed (see templateDraft.ts).
  if (process.env.DRAFT_MODE === 'template') return draftTemplatedEmail(input, app);
  const userPrompt = [
    `Recipient: ${input.contactName}${input.domain ? ` (${input.domain})` : ''}`,
    input.location ? `Location: ${input.location}` : '',
    input.description ? `Their own description of what they cover:\n"""\n${input.description}\n"""` : '',
    input.dossier
      ? `Verified facts from their own site (mention at most ONE, exactly as stated, no embellishment):\n- ${input.dossier.summary}${input.dossier.hook ? `\n- Specific detail: ${input.dossier.hook}` : ''}${input.dossier.covers.length ? `\n- They cover: ${input.dossier.covers.join(', ')}` : ''}`
      : '',
    '',
    `App facts you may use (and nothing else):`,
    `- ${publicName(app)}: ${app.oneLiner}`,
    `- ${platformFact(app)}`,
    `- Category: ${app.category}`,
    `- Link: ${publicUrl(app)}`,
  ]
    .filter((l) => l !== '')
    .join('\n');

  const ask = (extra: string) => {
    const text = cliComplete(
      `${systemPrompt(app)}\n\n${userPrompt}${extra}\n\nReply with ONLY a JSON object {"subject": string, "body": string}. Body: plain text, 90-140 words, 2-3 short paragraphs, no greeting name guess if unsure (start with "Hi there," instead). No sign-off, no links beyond the app link, no footer. No markdown fences, no commentary.`,
      { maxTurns: 2 },
    );
    const parsed = extractJson<Draft>(text, 'object');
    if (!parsed || typeof parsed.subject !== 'string' || typeof parsed.body !== 'string') throw new Error('Draft reply was not valid JSON');
    return { subject: asciify(parsed.subject).trim(), body: tidyBody(asciify(parsed.body)) };
  };
  let draft = ask('');
  let problems = draftProblems(draft, app);
  if (problems.length) {
    draft = ask(`\n\nYour previous draft was rejected for: ${problems.join(', ')}. Write a new draft that fixes all of these.`);
    problems = draftProblems(draft, app);
  }
  if (problems.length) throw new Error(`draft rejected by checks: ${problems.join(', ')}`);
  return draft;
}
