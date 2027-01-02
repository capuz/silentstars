# SilentStars

> Not famous. Not abandoned. Just building.

[![License](https://img.shields.io/github/license/capuz/silentstars)](LICENSE)
[![Nightly collect + deploy](https://github.com/capuz/silentstars/actions/workflows/collect.yml/badge.svg)](https://github.com/capuz/silentstars/actions/workflows/collect.yml)
[![Live site](https://img.shields.io/badge/site-live-brightgreen)](https://silentstars.dev/)

A static site that surfaces open source projects flying under the radar that are **still shipping**: newborns, solo builders, projects that came back after a long pause. Ranked by activity relative to stars and watchers.

**Live:** https://silentstars.dev

| Home | Project page | Weekly edition |
|---|---|---|
| [![SilentStars home page: hero, stats and top picks](docs/screenshots/home.jpg)](https://silentstars.dev/) | [![Project page for haoming-luo/agentfem with health bar, signals and README](docs/screenshots/project.jpg)](https://silentstars.dev/projects/haoming-luo--agentfem/) | [![Weekly edition 2026-W45 listing the projects that moved that week](docs/screenshots/weekly.jpg)](https://silentstars.dev/weekly/2026-W45/) |

---

## What this is

A directory of open source projects that are actively maintained but under-recognized. Every night the pipeline scores each tracked project on two axes — `healthScore` (is it alive right now?) and `undervaluedScore` (signal relative to reach) — classifies it into one of 7 vital states, and tags it with behavioral signals (`solo_builder`, `hidden_gem`, `fork_magnet`, `funded`, etc.) that drive the home page sections. One project is highlighted daily on Bluesky ([@silentstars.dev](https://bsky.app/profile/silentstars.dev)), and every Monday a [weekly edition](https://silentstars.dev/weekly/) rounds up the projects that moved — rising, shipping, lighting up — and goes out as a Bluesky thread. About 420 projects are listed as of November 2026.

---

## Stack

- [Astro](https://astro.build) + TypeScript (content collections)
- GitHub Actions (nightly discover → collect → build → deploy)
- GitHub Pages — zero cost, zero backend

---

## How projects get in

### 1. Auto-discovery (nightly)

`scripts/discover.ts` queries the GitHub Search API each night and writes candidates
to `data/discovered.json`. `scripts/collect.ts` then merges all sources, deduplicates,
and drops any discovered repo whose `healthScore` falls below the threshold.

Configure discovery in `data/discovery.config.json`:

```json
{
  "starsRange": { "min": 5, "max": 500 },
  "pushedWithinDays": 90,
  "maxCandidatesPerNight": 250,
  "vitalityThreshold": 40,
  "excludeRepos": ["capuz/silentstars"],
  "excludeOwners": ["docker", "microsoft", "shopify"]
}
```

| Field | Description |
|---|---|
| `starsRange` | Avoids empty repos (0–4) and larger ones (>500) |
| `pushedWithinDays` | Only considers repos pushed to recently |
| `maxCandidatesPerNight` | Hard cap — prevents exhausting the 30 req/min rate limit |
| `vitalityThreshold` | Discovered repos with `healthScore` below this won't appear in the directory |
| `excludeRepos` | Repos never listed, discovered or submitted (e.g. this one) |
| `excludeOwners` | Company accounts whose repos are never listed (shortened above) |

### 2. Manual curation — `data/promoted.json`

An array of `{ repo, until }` entries:

```json
[
  { "repo": "Code-Society-Lab/matrixpy", "until": null },
  { "repo": "carlos-menezes/caravan", "until": "2026-09-27" }
]
```

- `until: null` — permanent curation.
- `until: "<date>"` — time-boxed; the entry is pruned once it expires.

This is an **inclusion** mechanism, not a **classification** one: a promoted repo still
gets its `status` computed normally by `computeStatus()` (see [Vital states](#vital-states)).
Promotion only bypasses the `healthScore` threshold that would otherwise exclude it — it
has no relationship to the `watched` status.

### 3. Community submissions (GitHub Issues)

Open an issue using the **Submit a project** template. `process-submission.yml` validates
the repo against the GitHub API (public, not archived, not a fork, not in `excludeOwners` or
`excludeRepos`, 500 stars or fewer, at least one commit in the last 90 days, and a description
or README that says what it does), adds it to `data/promoted.json` with a 30-day window, and
runs the full collect → build → deploy → Bluesky post pipeline. The submitter gets an
acceptance email (see [Email notifications](#email-notifications)), and Claude posts a
short take on the project as an issue comment (see below).

Repos that nobody but their owner has starred yet aren't rejected — they're
parked on a **90-day standby** in `data/standby.json`, the submitter is told why, and the issue
is closed. `standby-recheck.yml` checks them daily: once a repo gets a star from
someone other than its owner, the submission is reprocessed and published; entries still
silent after 90 days are dropped. Forks don't count as signal.

Accepted submissions go live on the site right away, but their Bluesky posts go through a
**queue** in `data/bsky-queue.json` (`scripts/bsky-queue.ts`): at most 5 community picks
per UTC day plus the daily pick, oldest first, one per author a day and at least an hour after
the last post. When everyone waiting fits in the day, the post goes out a few minutes after the
deploy. When they don't, posts wait for their slots, from 00, 03, 06, 09 and 21 UTC. Meanwhile
the issue is labelled `bsky-queued` with its place in line and closes as soon as the card is
online. `bsky-queue.yml` (every half hour) posts the next one due, leaves the link in a new issue
comment and emails the submitter. It also closes any issue still open whose card is online, except one that was closed
before and someone reopened.

---

## Running locally

1. Create a GitHub personal access token (read-only, public repos scope is enough).
2. Export it:
   ```bash
   export GITHUB_TOKEN=ghp_your_token_here
   ```
3. Run the pipeline:
   ```bash
   npm run pipeline discover,collect   # several tasks in order (see Automation)
   # or step by step:
   npm run discover      # writes data/discovered.json
   npm run collect       # merges sources → data/latest.json + src/content/projects/
   ```

---

## Claude Code assists with…

A few spots in the pipeline lean on Claude Code CLI (`claude -p`) for text generation.
All of them are optional and fail gracefully without a token — nothing in the pipeline
depends on Claude Code being available.

- **The daily post's hook** — `scripts/post-pitch.ts` prefers the GitHub description or
  README first line for the "what it does" line of the Bluesky post. Only when that's too
  weak (status text, a bare pointer, too short) does it fall back to
  `scripts/claude-cli.ts` to generate one.
- **Translation** — `scripts/collect-i18n.ts` detects non-English descriptions/READMEs
  and translates them via Claude Code, caching results in `data/translations.json` keyed
  by repo and content hash so an unchanged project never costs a repeat call. Translated
  pages say so and link to the original on GitHub.
- **Weekly notes** — `scripts/weekly-notes.ts` writes the one-line note under each project
  in the [weekly edition](https://silentstars.dev/weekly/) from its commits and releases.

---

## Email notifications

- `scripts/notify-owners.ts` — lets the owner of an auto-discovered project know it was
  featured (only if their GitHub profile has a public email); idempotent via
  `data/posted.json`, so a repo is never emailed twice.
- `scripts/send-email.ts` + `scripts/email/` — sends "accepted" / "already listed" emails
  to submitters via [Resend](https://resend.com).

Requires `RESEND_API_KEY` and `NOTIFY_FROM_EMAIL` secrets.

---

## Development

```bash
npm install
npm run dev       # http://localhost:4321/
npm run build     # static output in dist/
npm run preview   # serve dist/ locally
```

---

## How projects are scored

### `healthScore` (0–100) — Is the project alive and maintained right now?

| Weight | Dimension | Notes |
|--------|-----------|-------|
| 35% | **Recency** | Linear decay over 90d from last commit |
| 25% | **Commit cadence** | Consistency of commit intervals |
| 20% | **Issue health** | `closedIssues ÷ totalIssues` |
| 20% | **PR health** | `mergedPRs ÷ totalPRs` |

Bands: 🟢 Healthy 80–100 · 🟡 Stable 60–79 · 🟠 Quiet 40–59 · 🔴 At Risk <40

### `undervaluedScore` (0–100) — Signal relative to reach

Repos with high signal and low reach rank highest. The directory is sorted by this.

```
signal = 0.25 × commitVelocity  (commits in 90d, 30=max)
       + 0.20 × contributorWork (uniqueAuthors × commits90d / 100)
       + 0.20 × issueResolution (closedIssues ÷ total)
       + 0.20 × forkRatio       (forks ÷ stars)
       + 0.10 × releaseCadence  (releases in 90d, 3=max)
       + ageBonus               (up to 0.3 if repo > 6 months old, linear up to 24m)
       + homepageBonus          (0.05 if repo has a homepage URL)

reach  = log10(stars + watchers + 10)
score  = round((signal / reach) × 100), capped at 100
```

---

## Vital states

| State | Meaning |
|-------|---------|
| `thriving` | Commit in the last 14 days |
| `quiet` | None of the other states apply |
| `at_risk` | 2–12 months with no commits + open issues/PRs |
| `newborn` | Created < 2 months ago, README + license + commit in the last 14 days |
| `revived` | Gap of > 6 months between commits; latest commit in the last 30 days |
| `watched` | Small repo with an unusually high watcher-to-star ratio (`watchers ÷ stars ≥ 2`, `watchers ≥ 5`, `stars ≤ 150`) — people are following closely before it has star traction |
| `archived` | Officially archived or no commits in 18+ months — hidden from directory |

`watched` is a computed status, not manual curation — don't confuse it with promotion via
`data/promoted.json` above, which is a separate, orthogonal mechanism (it controls
inclusion, not `status`).

---

## Automation

| Workflow | Trigger | What it does |
|---|---|---|
| `collect.yml` | Nightly cron, push to `main`, accepted submissions, manual | The pipeline: runs the tasks its trigger needs (see [Pipeline](#pipeline)) |
| `ci.yml` | Pull requests | `npm test` and `astro check`, read-only |
| `process-submission.yml` | Issue opened | Validates a community submission, adds it to `data/promoted.json` and the Bluesky queue, publishes its card, notifies the submitter |
| `post-manual.yml` | Manual (`workflow_dispatch`) | Re-post a specific project or the daily pick to Bluesky, with a dry-run option |
| `bsky-queue.yml` | Every half hour | Posts the next queued submission if one is due, emails the submitter and closes issues whose card is online |
| `retry-nightly.yml` | On completion of `collect.yml` or `process-submission.yml` | Reruns it if GitHub never assigned a hosted runner |
| `post-weekly.yml` | Mondays 13:17 UTC | Posts the latest closed `/weekly/` edition to Bluesky as a thread |
| `standby-recheck.yml` | Daily | Drops expired standby submissions and reprocesses those that gained outside signal |

A handful of other `workflow_dispatch`-only workflows (OG previews, test emails, Bluesky profile updates, recovery) are maintenance tools.

---

## Pipeline

`collect.yml` runs a list of tasks. `scripts/pipeline.ts` holds the tasks, what each one
depends on, and which ones each trigger needs:

| Mode | Used by | Tasks |
|---|---|---|
| `schedule` | Nightly cron | `discover`, `collect`, `history`, `graduates`, `notes`, `deploy`, `post`, `redeploy` |
| `issue` | Accepted submissions | `submissions`, `deploy`, `queue` |
| `push` | Push to `main` | `deploy` |

A manual run takes a mode or your own list, like `collect,history,deploy`. It fails if a task
is missing one it depends on (`redeploy` needs `post`), and `dry_run`, on by default, only
stops the Bluesky posts: data is still committed and the site deployed.

The `issue` mode adds every accepted submission that isn't on the site yet and leaves the rest
of last night's data as it was. When several arrive together, the first runs publish them all
and the others finish without deploying.

To add a mode, add a line to `MODES`. To add a data task, add it to `TASKS` with its command.

---

## Deployment

The `deploy` task runs `astro build`, takes the OG card screenshots with Playwright
(`scripts/og-screenshot.ts`) and publishes to GitHub Pages. After the daily post, `redeploy`
rebuilds the site so the project's page shows its Bluesky link.

Use `post-manual.yml` to trigger a manual (re)post outside the nightly schedule.

In the repo settings, set **Pages source** to **GitHub Actions**.

---

## License

Licensed under the [Apache License 2.0](LICENSE).
