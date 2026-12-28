---
repo: "binbandit/kite"
name: "kite"
description: "Zero-thought continuous synthesis version control for Git workflows"
readmeQualityOk: true
url: "https://github.com/binbandit/kite"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["ai", "cli", "conventional-commits", "developer-tools", "git", "rust", "version-control"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-03-02T09:17:36Z"
lastCommitAt: "2026-12-28T07:57:48Z"
lastReleaseAt: "2026-12-08T09:00:51Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 42
maintainers: ["binbandit", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5acbece59079b65ee6026eb423f93b00a35cf8b3ec6ab996a9076fef40f4d67b/binbandit/kite"
---

# 🪁 Kite (`kt`)

**Fast quicksaves and inspectable AI-assisted landing for Git.**

Kite turns quicksaves into reviewable history and pull requests:

- `kt` creates instant `[kite] save` snapshots while you are coding.
- `kt land` rewrites contiguous Kite saves into reviewable commits.
- `kt publish` pushes the rewritten branch when you are ready.
- `kt pr` opens a GitHub pull request for the landed branch with `gh`.
- `kt ship` quicksaves, lands, publishes, and opens or refreshes the PR in one command, automatically accepting the land and PR previews. Add `--babysit` to hand the PR to an agent until it merges.

`kt go` is optional. It creates and checks out a fresh branch for a new piece of work, or switches to the named branch when it already exists. If you are already on the branch you want, keep using `kt`, `kt land`, and `kt publish` there.

The tool is intentionally opinionated about safety:

- landing only operates on committed Kite saves
- the plan is shown before history is rewritten
- landing is local by default
- every land records a rollback marker for `kt undo`

## The Workflow

### 1. Quicksave While You Work

When you are coding, run:

```bash
kt
```
