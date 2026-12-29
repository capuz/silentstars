---
repo: "stencil-hq/roboomp"
name: "roboomp"
description: "⌥ GitHub bot with the maintainer wired in. Built by Stencil Labs."
readmeQualityOk: true
url: "https://github.com/stencil-hq/roboomp"
language: "Python"
languages: ["Python"]
languagePcts: [83]
topics: ["ai-agents", "code-review", "forgejo", "github-bot", "issue-triage", "python", "self-hosted"]
stars: 30
forks: 4
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 12
recentReleases: 2
createdAt: "2026-12-20T17:15:47Z"
lastCommitAt: "2026-12-29T13:35:38Z"
lastReleaseAt: "2026-12-27T15:25:37Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 40
maintainers: ["can1357", "H4vC", "koeria"]
openGraphImageUrl: "https://opengraph.githubassets.com/a589f0bc43b7baf759a7327ab8e9bb957664c7fc79d201cb3b72e9c470dbd6f6/stencil-hq/roboomp"
---

Self-hosted GitHub / Forgejo bot that triages issues, fixes bugs, reviews pull requests and babysits releases by driving [`omp --mode rpc`](https://github.com/can1357/oh-my-pi) as a subprocess.

- **Issues** — classify, label, then: reproduce → fix → PR (`bug` / `documentation`), answer (`question`), comment (`enhancement` / `proposal` / `invalid`), or comment-and-close (`duplicate`). Opt-in per repo: listing `enhancement` / `proposal` in `[repos."owner/repo".triage] auto_pr_types` makes them implement → PR instead.
- **Follow-ups** — comments and PR review comments resume the same omp session, so the agent keeps its prior reasoning; a restart resumes via `omp --continue`.
- **PR review** — ranks and labels incoming PRs (`[pr_review]`).
- **Release sentinel** (opt-in, `[release] enabled = true`) — watches CI for release commits/tags, repairs failures and retags.
