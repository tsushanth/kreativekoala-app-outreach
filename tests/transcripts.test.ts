import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, utimesSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { dirname, join } from 'path';
import { cliComplete } from '../src/llm';
import { pruneTranscripts } from '../src/pruneTranscripts';

test('every Claude call, including the stdin retry, asks for no saved session and keeps its other arguments', () => {
  const dir = mkdtempSync(join(tmpdir(), 'kk-cli-'));
  const bin = join(dir, 'claude');
  // First call fails the way the wrapper does after an account switch; the second answers.
  writeFileSync(bin, `#!/bin/bash
cat > /dev/null
echo "$*" >> "${dir}/args"
[ "$(wc -l < "${dir}/args")" -eq 1 ] && { echo "Input must be provided either through stdin or as a prompt" >&2; exit 1; }
echo answer
`);
  chmodSync(bin, 0o755);
  process.env.CLAUDE_BIN = bin;
  try {
    assert.equal(cliComplete('hi', { tools: 'WebFetch WebSearch', maxTurns: 12 }), 'answer');
  } finally { delete process.env.CLAUDE_BIN; }
  const calls = readFileSync(join(dir, 'args'), 'utf8').trim().split('\n');
  assert.equal(calls.length, 2);
  for (const c of calls) assert.match(c, /^-p --no-session-persistence --output-format text --model \S+ --max-turns 12 --allowedTools WebFetch WebSearch$/);
});

const CWD = '/Users/x/kk_repo/harness/app-outreach';
const FOLDER = '-Users-x-kk-repo-harness-app-outreach';
const id = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const DAY = 86_400_000;
const HEADLESS = '{"type":"user","entrypoint":"sdk-cli"}\n';

function setup() {
  const home = mkdtempSync(join(tmpdir(), 'kk-prune-'));
  const put = (path: string, ageDays: number, body = HEADLESS) => {
    const f = join(home, path);
    mkdirSync(dirname(f), { recursive: true });
    writeFileSync(f, body);
    const at = new Date(Date.now() - ageDays * DAY);
    utimesSync(f, at, at);
    return f;
  };
  return { home, put, a: `.claude-accounts/account-a/projects/${FOLDER}`, b: `.claude-accounts/account-b/projects/${FOLDER}` };
}

test('old headless sessions go, with their sub-agent files, in every account', () => {
  const { home, put, a, b } = setup();
  const gone = [put(`${a}/${id(1)}.jsonl`, 4), put(`${a}/${id(1)}/subagents/agent-1.jsonl`, 4), put(`${b}/${id(2)}.jsonl`, 4),
    put(`.claude/projects/${FOLDER}/${id(3)}.jsonl`, 4), put(`${a}/${id(4)}/subagents/agent-2.meta.json`, 4, '{}')];
  const r = pruneTranscripts({ home, cwd: CWD, listOpen: () => 'n/dev/null\n' });
  assert.deepEqual(gone.filter(existsSync), []);
  assert.equal(r.sessions, 4);
});

test('recent, interactive, unrecognised, open and other projects\' files stay', () => {
  const { home, put, a } = setup();
  const open = put(`${a}/${id(5)}.jsonl`, 9);
  const kept = [open,
    put(`${a}/${id(1)}.jsonl`, 2.9),
    put(`${a}/${id(2)}.jsonl`, 9), put(`${a}/${id(2)}/subagents/agent-1.jsonl`, 1), // one recent file keeps the session
    put(`${a}/${id(3)}.jsonl`, 9, '{"entrypoint":"cli"}\n'),
    put(`${a}/${id(4)}.jsonl`, 9, `${HEADLESS}{"entrypoint":"cli"}\n`), // later resumed by hand
    put(`${a}/${id(6)}.jsonl`, 9, '{"type":"user"}\n'),
    put(`${a}/memory/MEMORY.md`, 90), put(`${a}/notes.jsonl`, 90),
    put(`.claude-accounts/account-a/projects/${FOLDER}-other/${id(7)}.jsonl`, 90),
    put(`.claude-accounts/account-a/projects/-Users-x-research-engine/${id(8)}.jsonl`, 90)];
  assert.equal(pruneTranscripts({ home, cwd: CWD, listOpen: () => `n${open}\n` }).sessions, 0);
  assert.deepEqual(kept.filter((f) => !existsSync(f)), []);
});

test('nothing is deleted when open files cannot be listed, and a missing folder is fine', () => {
  const { home, put, a } = setup();
  const f = put(`${a}/${id(1)}.jsonl`, 9);
  assert.equal(pruneTranscripts({ home, cwd: CWD, listOpen: () => null }).sessions, 0);
  assert.ok(existsSync(f));
  assert.equal(pruneTranscripts({ home, cwd: '/nowhere', listOpen: () => '' }).sessions, 0);
});
