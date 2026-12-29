---
repo: "msummer/trail-blazer-flow"
name: "trail-blazer-flow"
description: "Claude Code issue workflow harness: planner → implementer → verifier subagents, worktree-parallel mode, repo onboarding. Installs as a target repo's .claude/ directory."
readmeQualityOk: true
url: "https://github.com/msummer/trail-blazer-flow"
language: "Shell"
languages: ["Shell"]
languagePcts: [99]
stars: 5
forks: 0
openIssues: 15
closedIssues: 403
watchers: 1
contributors: 2
recentReleases: 8
createdAt: "2026-06-12T21:11:41Z"
lastCommitAt: "2026-12-29T15:46:24Z"
lastReleaseAt: "2026-12-28T22:59:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 97
undervaluedScore: 64
maintainers: ["msummer"]
openGraphImageUrl: "https://opengraph.githubassets.com/7eb8e07671c5376df33d28ed70fca76b8d078222b0acb10adb739776f5c35562/msummer/trail-blazer-flow"
---

# Trail Blazer Flow

**A Claude Code plugin that turns GitHub issues into reviewed, tested pull requests.** You write an
issue; the harness plans it, you approve the plan, it writes the code, an independent reviewer
checks the work, and a PR shows up for you to merge. Once you trust it, you can let it approve
low-risk plans and merge its own PRs as well.

Everything runs locally, on your Claude Code subscription or (without merge autonomy, see
[Running on Codex](#running-on-codex)) your Codex CLI login. You don't need API keys, OAuth
tokens, or GitHub Actions.

> **Status: early access.** This harness is being tested by a small group. Expect rough edges and
> the occasional breaking change, and note that updates arrive automatically by default (see
> [Updating](#updating)). Bug reports and feedback are very welcome:
> [open an issue](https://github.com/msummer/trail-blazer-flow/issues). Licensed under
> [MIT](https://github.com/msummer/trail-blazer-flow/blob/HEAD/LICENSE).

**Contents**
