// LLM access for the harness. The live pipeline (harness/app-outreach/run.ts -> src/pipeline.ts) uses
// cliComplete below (Claude Code CLI on the plan, no API key). apiComplete (OpenRouter) is only used by the
// unused burst.ts / qualify.ts modes and does nothing unless OPENROUTER_API_KEY is set, which it is not.

import { spawnSync } from 'child_process';

// Claude Code CLI client (the harness's only LLM path). It runs `claude -p` signed in with the
// owner's plan on the Mac mini. It never uses an API key: provider keys are removed from the
// child's environment so a stray ANTHROPIC_*/OPENROUTER_* variable cannot switch it to paid API use.
// `claude` must be the ~/.claude-accounts/bin wrapper (it fails over between the two plan accounts).

// --no-session-persistence: every call is a one-off that nothing resumes or reads back. Without it Claude Code saved a
// ~0.3 MB transcript per call, about 900 MB a day, which filled the mini's disk (Dec 2026).

const SCRUB_ENV = ['ANTHROPIC_API_KEY', 'ANTHROPIC_AUTH_TOKEN', 'ANTHROPIC_BASE_URL', 'CLAUDE_CODE_USE_BEDROCK', 'CLAUDE_CODE_USE_VERTEX', 'OPENROUTER_API_KEY'];

export interface CliCompleteOpts { tools?: string; maxTurns?: number; timeoutMs?: number }

function runClaudeOnce(prompt: string, opts: CliCompleteOpts): { out: string; err: string; status: number | null; spawnError?: string } {
  const args = ['-p', '--no-session-persistence', '--output-format', 'text', '--model', process.env.OUTREACH_CLAUDE_MODEL || 'sonnet', '--max-turns', String(opts.maxTurns ?? 3)];
  args.push('--allowedTools', opts.tools ?? 'WebSearch');
  const env = { ...process.env };
  for (const k of SCRUB_ENV) delete env[k];
  const result = spawnSync(process.env.CLAUDE_BIN || 'claude', args, {
    input: prompt,
    encoding: 'utf8',
    timeout: opts.timeoutMs ?? 240_000,
    maxBuffer: 8 * 1024 * 1024,
    env,
  });
  return { out: (result.stdout || '').trim(), err: (result.stderr || '').trim(), status: result.status, spawnError: result.error?.message };
}

// The account-switching wrapper cannot replay a prompt piped on stdin, so the first call after a
// switch fails with "Input must be provided ..."; one retry is enough (see runs.jsonl, Sept 2026:
// thousands of searches died on exactly this).
const STDIN_RETRY = /Input must be provided either through stdin or as a prompt/i;

export function cliComplete(prompt: string, opts: CliCompleteOpts = {}): string {
  let r = runClaudeOnce(prompt, opts);
  if (!r.spawnError && r.status !== 0 && STDIN_RETRY.test(`${r.err}\n${r.out}`)) r = runClaudeOnce(prompt, opts);
  if (r.spawnError) throw new Error(`claude CLI failed to run: ${r.spawnError}`);
  if (r.status !== 0) throw new Error(`claude CLI exited ${r.status}: ${(r.err || r.out).slice(0, 300)}`);
  if (/^Not logged in/i.test(r.out)) throw new Error('claude CLI is not logged in for this session');
  return r.out;
}

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || '';
const OPENROUTER_BASE_URL = process.env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1';
const DEFAULT_MODEL = process.env.OUTREACH_CLI_MODEL || 'anthropic/claude-3.5-sonnet';

export interface ApiCompleteOpts {
  model?: string;
  maxTokens?: number;
  timeoutMs?: number;
}

export async function apiComplete(prompt: string, opts: ApiCompleteOpts = {}): Promise<string> {
  // Graceful fallback to CLI if no API key is configured
  if (!OPENROUTER_API_KEY) {
    return cliCompleteFallback(prompt, opts);
  }

  const model = opts.model || DEFAULT_MODEL;
  const maxTokens = opts.maxTokens ?? 4096;
  const timeoutMs = opts.timeoutMs ?? 240_000;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        'HTTP-Referer': 'https://kreativekoala.llc',
        'X-Title': 'Kreative Koala Outreach Harness',
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: prompt }],
        max_tokens: maxTokens,
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      const body = await res.text().catch(() => '');
      throw new Error(`OpenRouter HTTP ${res.status}: ${body.slice(0, 500)}`);
    }

    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
      error?: { message?: string };
    };

    if (data.error?.message) {
      throw new Error(`OpenRouter error: ${data.error.message}`);
    }

    const content = data.choices?.[0]?.message?.content ?? '';
    return content.trim();
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new Error(`OpenRouter request timed out after ${timeoutMs}ms`);
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

// Fallback: the original CLI-based completion. Kept for local testing or if the
// API key is temporarily missing.
function cliCompleteFallback(prompt: string, opts: ApiCompleteOpts = {}): string {
  const { spawnSync } = require('child_process');
  const args = ['-p', '--no-session-persistence', '--output-format', 'text', '--model', DEFAULT_MODEL];
  args.push('--allowedTools', 'WebSearch');

  const result = spawnSync(process.env.CLAUDE_BIN || 'claude', args, {
    input: prompt,
    encoding: 'utf8',
    timeout: opts.timeoutMs ?? 240_000,
    maxBuffer: 8 * 1024 * 1024,
    env: process.env,
  });

  if (result.error) throw new Error(`claude CLI failed to run: ${result.error.message}`);
  if (result.status !== 0) throw new Error(`claude CLI exited ${result.status}: ${(result.stderr || result.stdout || '').slice(0, 300)}`);
  const out = (result.stdout || '').trim();
  if (/^Not logged in/i.test(out)) throw new Error('claude CLI is not logged in for this session');
  return out;
}

export function extractJson<T = unknown>(text: string, kind: 'array' | 'object'): T | null {
  const open = kind === 'array' ? '[' : '{';
  const close = kind === 'array' ? ']' : '}';
  const start = text.indexOf(open);
  const end = text.lastIndexOf(close);
  if (start < 0 || end <= start) return null;
  try {
    return JSON.parse(text.slice(start, end + 1)) as T;
  } catch {
    return null;
  }
}
