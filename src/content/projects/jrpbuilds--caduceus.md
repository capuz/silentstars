---
repo: "jrpbuilds/caduceus"
name: "caduceus"
description: "Unix daemon that auto-reviews GitHub pull requests with multi-lane AI finder/verifier agents in isolated worktrees - optional Hermes plugin, budget-capped, no babysitting."
readmeQualityOk: true
url: "https://github.com/jrpbuilds/caduceus"
homepage: "https://jrpbuilds.co.uk/projects/caduceus/"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["agentic-ai", "automation", "github", "github-issues", "hermes", "hermes-agent", "llm", "rust"]
stars: 8
forks: 0
openIssues: 56
closedIssues: 388
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2026-07-12T21:12:59Z"
lastCommitAt: "2026-12-21T14:42:11Z"
lastReleaseAt: "2026-12-13T23:36:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 62
maintainers: ["jrpbuilds"]
openGraphImageUrl: "https://opengraph.githubassets.com/cece87bf74ee5a98747c3f6b8b0ad9a57d8e991a5f7160cb4c08bb0846faf40e/jrpbuilds/caduceus"
---

# Caduceus

> A Hermes plugin that auto-reviews pull requests in an OCI sandbox and
> implements handoff tickets — without making you babysit either.

Caduceus is a Unix one-shot tick daemon (Rust binary + Hermes plugin +
operator-owned Python bridge). Cron invokes `caduceus run` about every two
minutes. Linux is tier-1; macOS is tier-2 and CI-enforced. Windows is not a
target.

**Two jobs, one binary:**

1. **Auto-review PRs** (opt-in). With `auto_review.enabled` and
   `executor_mode: oci`, each new PR head runs in an isolated sandbox.
   Result: sticky PASS/FAIL with findings. Trusted authors can comment
   `/caduceus review` to re-run the current head.
2. **Implement handoff tickets.** Label an issue `autofix`; Caduceus claims it,
   provisions a worktree, runs your harness under timeout, then commits, pushes,
   opens a PR, comments, and closes — checkpointed before each side effect.

The daemon owns polling, claims, worktrees, timeouts, Git/GitHub, and the
public-voice filter. Your worker owns “what should the code say?” They meet at
env vars and `worker-result.json`. Pull-only (no inbound HTTP). No auto-merge.
Reviews and PRs are for a human to act on.
