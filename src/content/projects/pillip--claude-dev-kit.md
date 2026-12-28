---
repo: "pillip/claude-dev-kit"
name: "claude-dev-kit"
description: "A Claude Code kit that turns a PRD into shipped code — 32 AI agents, 21 skills, full implement-review-ship pipeline"
readmeQualityOk: true
url: "https://github.com/pillip/claude-dev-kit"
language: "Python"
languages: ["Python"]
languagePcts: [90]
topics: ["ai-agents", "autonomous-coding", "claude", "claude-code", "code-generation", "developer-tools", "devkit", "prd"]
stars: 11
forks: 0
openIssues: 6
closedIssues: 71
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-18T05:14:58Z"
lastCommitAt: "2026-12-28T13:53:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 62
maintainers: ["pillip"]
openGraphImageUrl: "https://opengraph.githubassets.com/167d5a874a703eafed2fa9aedff976f69e497d6d2c69ca4f9c7ad95801f8963e/pillip/claude-dev-kit"
---

# claude-kit

Turn a PRD into shipped code you can trust without re-reading it. claude-kit is a **verification & delegation control plane** for Claude Code — it delegates work to the strongest runtime capability available, then makes the result trustworthy: deterministic gates, separate-context auditors, and provenance contracts around every artifact.

## Why claude-kit?

**Positioning: verification & delegation control plane.** The kit's bet is that AI productivity is bottlenecked not by the model but by trust. As frontier models get stronger, "can the model do it" stops being the question — "can you merge what it did without re-reading all of it" remains. Teaching the model *how* to work depreciates with every model release; verifying *what* it produced does not. So the kit delegates work to the strongest runtime capability available and concentrates on what survives model progress:
