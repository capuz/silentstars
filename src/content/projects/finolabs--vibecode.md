---
repo: "finolabs/vibecode"
name: "vibecode"
description: "One engineering practice for AI coding agents: routing, delegation, review gates and verification for Claude Code, Codex and Antigravity."
readmeQualityOk: true
url: "https://github.com/finolabs/vibecode"
homepage: "https://finolabs.io"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["agent-skills", "antigravity", "claude-code", "claude-code-plugin", "codex", "finolabs"]
stars: 6
forks: 3
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-11-01T18:08:04Z"
lastCommitAt: "2026-11-30T12:37:15Z"
lastReleaseAt: "2026-11-06T01:46:34Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 75
maintainers: ["fioenix"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1442098194/e69d37a7-5668-4619-8512-1587c8e9ba1d"
---

Depth routing, cross-agent delegation and review gates for Claude Code, Codex and Antigravity. Scripts enforce the merge gate; the rest is guidance your agents follow.</p>

## What you get

- **The right depth for every task.** A typo fix stays quick; a risky change gets a plan, a failing test first and a security review. (`coding-router`)
- **The right agent for each job.** Tasks go to Claude Code, Codex or Antigravity by the assignment matrix you set and the quota each has left. (`delegate`)
- **No agent approves its own work.** A reviewer in a fresh context, from another model family whenever one is available (a same-family fallback is disclosed), posts a code review and a security review pinned to the exact commit, and `merge_check.py` blocks the merge until both approve that commit. (`review-gate`, `security-review-gate`)
- **Proof, not "done".** Tests are rerun and a receipt is written before work counts as finished. (`checks`)

Built with itself: from 2 to 13 November 2026, 263 pull requests merged in this repository, 255 of them with a posted code and security review, and 104 were sent back for rework at least once before they merged.
