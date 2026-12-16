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
forks: 14
openIssues: 67
closedIssues: 216
watchers: 1
contributors: 14
recentReleases: 9
createdAt: "2026-09-16T04:38:24Z"
lastCommitAt: "2026-12-16T14:38:12Z"
lastReleaseAt: "2026-10-30T08:36:52Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded", "release_machine", "fork_magnet"]
healthScore: 95
undervaluedScore: 76
maintainers: ["adityankale190895", "github-actions[bot]", "Moaz-Khur"]
openGraphImageUrl: "https://opengraph.githubassets.com/dd3fafc1388e7b9b08ee1752e93abbeaa01f80545d4f02073b991648e5d51e27/DiffCI/core"
fundingLinks: ["GITHUB:https://github.com/DiffCI", "THANKS_DEV:https://thanks.dev/u/gh/diffci"]
discussionCount: 7
---

# DiffCI Core

**Verification for AI coding agents.** DiffCI tells Claude Code, Codex, Cursor (or you) which tests and checks a change affects, runs them before the push instead of letting them fail at the full CI gate afterwards, and leaves a receipt of what ran and what was skipped. MIT licensed, runs locally, never uploads your code or reports unless you configure it (it does count runs by default: [usage counting](https://github.com/DiffCI/core/blob/HEAD/docs/telemetry.md)), and falls back to the full suite whenever the evidence is incomplete.

▶ [Watch the demo on YouTube](https://www.youtube.com/watch?v=ychCnVVRQq0)

```sh
npx "@diffci.com/diffci@latest" check
```

Run it in any Git checkout with Node.js 22.5+. [What the output means](https://github.com/DiffCI/core/blob/HEAD/docs/using-diffci.md).

This repository's own CI runs only the tests DiffCI selects, with the full suite every night as the safety net. The badge above is the test-step runner time DiffCI has saved on Core and DiffCI.com since November 28, net of DiffCI's own planning and recomputed daily ([how it's measured](https://diffci.com/case-studies/dogfood-record#ci-time-saved)).
