---
repo: "DiffCI/core"
name: "core"
description: "Open-source test-impact analysis for faster CI, with conservative fallbacks and reproducible evidence"
readmeQualityOk: true
url: "https://github.com/DiffCI/core"
homepage: "https://diffci.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["continuous-integration", "dependency-analysis", "typescript", "ci", "test-selection", "ai-agents", "claude-code", "codex", "mcp", "mit"]
stars: 7
forks: 15
openIssues: 31
closedIssues: 256
watchers: 1
contributors: 15
recentReleases: 9
createdAt: "2026-09-16T04:38:24Z"
lastCommitAt: "2026-12-22T10:37:42Z"
lastReleaseAt: "2026-10-30T08:36:52Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "funded", "release_machine", "fork_magnet"]
healthScore: 98
undervaluedScore: 78
maintainers: ["adityankale190895", "github-actions[bot]", "cbt0116"]
openGraphImageUrl: "https://opengraph.githubassets.com/c83d32b40665a9408944b760e701ca44840bc38a556bac653204975ed81fb06d/DiffCI/core"
fundingLinks: ["GITHUB:https://github.com/DiffCI", "THANKS_DEV:https://thanks.dev/u/gh/diffci"]
discussionCount: 7
---

# DiffCI Core

**Verification for AI coding agents.** DiffCI tells Claude Code, Codex, Cursor (or you) which tests and checks a change affects, runs them before the push instead of letting them fail at the full CI gate afterwards, and leaves a receipt of what ran and what was skipped. MIT licensed, runs locally, never uploads your code or reports unless you configure it (it does count runs by default: [usage counting](https://github.com/DiffCI/core/blob/HEAD/docs/telemetry.md)), and falls back to the full suite whenever the evidence is incomplete.

One changed file, 18 of 624 test files affected, and the reason each one was picked: the comment DiffCI leaves on a pull request ([how to turn it on](#github-action)).

**On our own two repositories**, DiffCI narrowed 210 of 440 commits to 1.9–4.7% of the test files and chose the full suite for the other 230. Checked against the full CI run, 1 of 142 skip decisions missed a failing test ([dogfood record](https://diffci.com/case-studies/dogfood-record), misses included).

```sh
npx "@diffci.com/diffci@latest" check
```
