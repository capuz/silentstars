---
repo: "finolabs/vibecode"
name: "vibecode"
description: "AI code review and delegation skills for Claude Code, Codex and Antigravity: depth routing, security review gates and verification before done."
readmeQualityOk: true
url: "https://github.com/finolabs/vibecode"
homepage: "https://finolabs.io/finolabs/vibecode/"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["agent-skills", "antigravity", "claude-code", "claude-code-plugin", "codex", "finolabs", "ai-agents", "ai-code-review", "claude-skills", "code-review"]
stars: 6
forks: 3
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-11-01T18:08:04Z"
lastCommitAt: "2026-12-08T18:05:14Z"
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
- **No agent approves its own work.** A reviewer in a fresh context, from another model family whenever one is available (a same-family fallback is disclosed; a higher model may review a lower model of its own family, when you give it the review role or ask for it), posts the reviews the change's files need, pinned to the exact commit (code and security for code and instruction files, one docs review for a docs-only change, a UI review beside them for UI files), and `merge_check.py` blocks the merge until each approves that commit (a later merge of the base branch that changes nothing of the pull request keeps its reviews).
