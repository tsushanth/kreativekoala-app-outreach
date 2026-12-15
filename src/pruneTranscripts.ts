import { spawnSync } from 'child_process';
import { readdirSync, readFileSync, rmSync, statSync } from 'fs';
import { homedir, userInfo } from 'os';
import { join } from 'path';

// Deletes this harness's own old Claude Code transcripts. cliComplete no longer saves any (--no-session-persistence);
// this clears the ones saved before that (about 900 MB a day) and the small stubs that sub-agents still leave.
// A session is deleted only if it sits in the folder Claude Code uses for this working directory, every file of it is
// older than `days`, it was headless (never an interactive session opened here), and no running process has it open.

const SESSION_ID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

/** Paths this user's processes have open, or null if that cannot be established. */
function openPaths(): string | null {
  // Full path: launchd's PATH in run_cycle.sh has no /usr/sbin. lsof exits 1 on harmless warnings, so judge by output.
  const r = spawnSync('/usr/sbin/lsof', ['-Fn', '-u', String(userInfo().uid)], { encoding: 'utf8', timeout: 60_000, maxBuffer: 64 * 1024 * 1024 });
  return r.error || !r.stdout ? null : r.stdout;
}

const filesUnder = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? filesUnder(join(dir, e.name)) : [join(dir, e.name)]));

function isHeadless(transcript: string): boolean {
  const origins = [...readFileSync(transcript, 'utf8').matchAll(/"entrypoint":"([^"]+)"/g)].map((m) => m[1]);
  return origins.length > 0 && origins.every((o) => o === 'sdk-cli');
}

export interface PruneOpts { cwd?: string; home?: string; days?: number; now?: number; listOpen?: () => string | null }

export function pruneTranscripts(opts: PruneOpts = {}): { sessions: number; bytes: number } {
  const home = opts.home ?? homedir();
  const cutoff = (opts.now ?? Date.now()) - (opts.days ?? 3) * 86_400_000;
  const folder = (opts.cwd ?? process.cwd()).replace(/[^A-Za-z0-9]/g, '-');
  const done = { sessions: 0, bytes: 0 };
  let open: string | null | undefined;

  // The config dirs the ~/.claude-accounts/bin/claude wrapper can pick.
  for (const config of ['.claude-accounts/account-a', '.claude-accounts/account-b', '.claude']) {
    const dir = join(home, config, 'projects', folder);
    let names: Set<string>;
    try { names = new Set(readdirSync(dir)); } catch { continue; }
    for (const id of new Set([...names].map((n) => n.replace(/\.jsonl$/, '')))) {
      if (!SESSION_ID.test(id)) continue;
      try {
        const transcript = names.has(`${id}.jsonl`) ? join(dir, `${id}.jsonl`) : null;
        const files = [...(transcript ? [transcript] : []), ...(names.has(id) ? filesUnder(join(dir, id)) : [])];
        const stats = files.map((f) => statSync(f));
        if (!stats.length || stats.some((s) => s.mtimeMs > cutoff)) continue;
        if (transcript && !isHeadless(transcript)) continue;
        if (open === undefined) open = (opts.listOpen ?? openPaths)();
        if (open === null) return done; // cannot tell what is in use: delete nothing
        if (open.includes(id)) continue;
        for (const name of [`${id}.jsonl`, id]) rmSync(join(dir, name), { recursive: true, force: true });
        done.sessions++;
        done.bytes += stats.reduce((n, s) => n + s.size, 0);
      } catch { /* vanished or unreadable: leave it */ }
    }
  }
  return done;
}
