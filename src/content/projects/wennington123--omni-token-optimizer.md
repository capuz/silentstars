---
repo: "Wennington123/omni-token-optimizer"
name: "omni-token-optimizer"
description: "Universal token-optimization suite for AI agents: 0-cost local hooks + behavioral skills (Caveman, Punisher, Ponytail + 6 empirical studies)"
readmeQualityOk: true
url: "https://github.com/Wennington123/omni-token-optimizer"
language: "Python"
languages: ["Python", "TypeScript", "Shell"]
languagePcts: [44, 35, 21]
topics: ["agent-skills", "ai-agents", "caveman", "claude-code", "context-window", "llm", "ponytail", "prompt-compression", "prompt-engineering", "token-efficiency"]
stars: 18
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 2
createdAt: "2026-11-24T13:35:18Z"
lastCommitAt: "2026-12-10T15:51:31Z"
lastReleaseAt: "2026-11-24T18:13:26Z"
status: "newborn"
tags: ["hidden_gem", "funded"]
healthScore: 79
undervaluedScore: 39
maintainers: ["Wennington123", "wennington"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1470214360/3edf425f-fbb2-4a8a-a559-7a9557423765"
fundingLinks: ["KO_FI:https://ko-fi.com/wenningtondaquino"]
---

# Omni-Token Optimizer Suite

**Evidence-based token optimization for coding agents.** The suite is ordered by measured impact, not by intuition: prompt-cache discipline first, observation masking second, compaction third. Every savings claim cites a paper listed in [references/papers.md](https://github.com/Wennington123/omni-token-optimizer/blob/HEAD/references/papers.md).

This is **v2**. It is based on a review of **41 papers (2023–2026)**, converted to Markdown and read in full. The review corrected several claims from v1. The old claims and their replacements are listed in [What we no longer claim](#5-what-we-no-longer-claim).

**Lineage.** v1 combined three community projects: **Caveman** (terse output), **Punisher Mode** (autonomy) and **Ponytail** (YAGNI). v2 keeps those behavioral rules where they remain useful, but no longer presents their repository percentages as scientific evidence.

> **The short version:** the largest measured saving is not prompt compression. It is **not breaking the prompt cache**. Compression that rewrites a cached prefix can cost more than it saves.
