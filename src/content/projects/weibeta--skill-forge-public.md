---
repo: "WeiBeta/skill-forge-public"
name: "skill-forge-public"
description: "Shenji Bailian | Turn capable agents into a coordinated engineering team. Roles, focused skills, clear handoffs and recoverable delivery. Let every agent do its own job, and let every delivery be traceable."
originalDescription: "神机百炼 | Turn capable agents into a coordinated engineering team. Roles, focused skills, clear handoffs and recoverable delivery. 让每个 Agent 各司其职，让每次交付有据可循。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/WeiBeta/skill-forge-public"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent-engineering", "agpl-3-0", "codex", "engineering-workflow", "multi-agent", "project-management", "skills"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-09T02:59:59Z"
lastCommitAt: "2026-12-27T14:52:15Z"
lastReleaseAt: "2026-12-09T06:09:34Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 28
maintainers: ["WeiBeta"]
openGraphImageUrl: "https://opengraph.githubassets.com/bfb579f6f36e00644e79338d4334668fb1cc0cddba8ba251d116cc4e0957021d/WeiBeta/skill-forge-public"
---

# 神机百炼 / skill-forge-public

**Skill Forge 1.0.0 · Infinite**

**Templates, skills, and handoff contracts for running multiple coding agents without losing track of who changed what.**

[Simplified Chinese](https://github.com/WeiBeta/skill-forge-public/blob/HEAD/README.zh-CN.md) · **English** · [Quickstart](https://github.com/WeiBeta/skill-forge-public/blob/HEAD/docs/QUICKSTART.md) · [Architecture](https://github.com/WeiBeta/skill-forge-public/blob/HEAD/docs/ARCHITECTURE.md)

## Infinite mode

An executor might stop at a plan when one authorized receipt is still missing. A second run might repeat a check that already passed. [Infinite](https://github.com/WeiBeta/skill-forge-public/blob/HEAD/docs/RUNTIME-CONTRACT.md#infinite) helps each role spot the difference and work toward the original acceptance criteria. Executors close authorized gaps. Controllers return new engineering work to executors. PMs collect results. Deliver once the required checks, independent review, receipts and closeout are complete. A pause, refusal, exhausted limit or unknown side effect stops the affected action.
