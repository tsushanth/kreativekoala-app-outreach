# Kreative Koala app press/community outreach harness (Mac mini)

Finds press, reviewers, YouTubers, newsletters, app-roundup sites and community curators who cover each app's
category, researches them, and drafts a pitch email. Apps are listed in `apps.json`.
**It never approves or sends email.** It writes leads and `draft` messages into calldesktech's shared outreach
tables (`product = "kreativekoala:<app>"`). The owner reviews, edits and approves them at
https://calldesk.tech/admin/outreach/queue (pick the app in the product dropdown); only approved messages are sent,
by calldesktech's autosend lane (pacing, daily cap, suppression, mailbox check, bounce/complaint pause, footer with
postal address and one-click unsubscribe are all applied there).

LLM calls use the Claude Code CLI on the owner's plan (`src/llm.ts: cliComplete`), through the
`~/.claude-accounts/bin/claude` wrapper. No API key is used: provider keys are removed from the child environment.
`burst.ts`, `qualify.ts` and `apiComplete` (OpenRouter) are an unused experiment and do nothing without
`OPENROUTER_API_KEY`.

## Pipeline per app (`src/pipeline.ts`)
search (WebSearch, `OUTREACH_SEARCH_QUERIES_PER_APP` queries) -> site check (media / not media / bot-walled /
unreachable) -> public contact email on the site's own domain -> research (the site's own pages) -> draft.
Drafts must pass mechanical checks (`draftProblems`: ASCII only, no iOS/Apple, no immigration wording, no numeric
claims, no first person singular, no caveats). One pitch per mailbox and per outlet across all apps.

## Control
- Stop everything now:  `touch ~/.kreativekoala-outreach/STOP`   (resume: `rm` it)
- Stop the schedule:    `launchctl bootout gui/$(id -u)/com.kreativekoala.app-outreach` (and `...-b`), then
  `launchctl disable gui/$(id -u)/com.kreativekoala.app-outreach`
- Run one app now:      `OUTREACH_APP_KEY=voxkey harness/app-outreach/run_cycle.sh`
- Dry run (no DB writes, prints draft text): `set -a; . ~/.kreativekoala-outreach/env; set +a; DRY_RUN=1 OUTREACH_APP_KEY=voxkey node_modules/.bin/tsx harness/app-outreach/run.ts`
- Funnel report (read only): `set -a; . ~/.kreativekoala-outreach/env; set +a; node_modules/.bin/tsx tools/report.ts`
- Tests: `npm test`
- Logs / history:       `~/.kreativekoala-outreach/logs/`, `~/.kreativekoala-outreach/runs.jsonl` (stage counters per app per run)
- Claude transcripts:   not saved (`--no-session-persistence`). Each run also deletes this harness's own headless transcripts
  untouched for 3 days (`src/pruneTranscripts.ts`). To debug one call with a transcript, run `claude -p` by hand from another folder.

## Apps left out of the loop
`OUTREACH_EXCLUDE_APPS` (default `gaugemint`; Gaugemint has its own batch and bounce guard). MeetingMind joined the loop on
2026-11-30 when its separate daily sender (`com.mm.outreach.daily`, `~/mm_daily.py`, which sent without per-message approval) was
retired; its drafts wait in the owner's queue like every other app. Its per-app rules live in `apps.json`
(`forbiddenTerms`, `blockTlds`). Import an old sender's skip list once with `tools/import-skip-domains.ts`. `OUTREACH_APPS=a,b` restricts a worker to some apps;
`OUTREACH_WORKER=<n>` gives that worker its own lock so two workers can run side by side (at most 2 Claude calls at once).
Apps run least-recently-run first (`~/.kreativekoala-outreach/last-run.json`).

## Limits
per run per app: `OUTREACH_SEARCH_QUERIES_PER_APP` (max 6), `OUTREACH_ENRICH_LIMIT_PER_APP` (15), `OUTREACH_RESEARCH_LIMIT_PER_APP` (10),
`OUTREACH_DRAFT_LIMIT_PER_APP` (10; 0 turns drafting off), `OUTREACH_MAX_PENDING_DRAFTS` (pending drafts across the
apps), `OUTREACH_DEADLINE_MIN` soft deadline per run. Skips under 400 MB free disk. A lead is never re-researched;
low-fit leads are marked `dead`.

## Env (`~/.kreativekoala-outreach/env`, chmod 600)
`SUPABASE_URL`, `SUPABASE_SERVICE_KEY`, plus the `OUTREACH_*` limits above.

## Template draft mode (DRAFT_MODE=template, default off)

With `DRAFT_MODE=template` the model writes only the subject and ONE sentence ("We noticed ...") that restates the verified fact from the recipient's own site. The body is fixed text: the app's `oneLiner` from `apps.json`, a bare link line (`Android: <Play link>` or `Web app: <site>`), an ask and an offer in wording that was already approved and sent, and the "Sushanth" signature (`src/templateDraft.ts`). The calldesktech auto approval mode accepts exactly these sentences; a free-form paraphrase of the product is blocked by its claims allow-list. Keep each `oneLiner` free of claims you cannot prove: the 12-01 review removed "on-device" (Pixora), "your email stays private" (TidyMail) and "note-taking" (Scribe AI, now a YouTube, lecture and PDF summarizer).
