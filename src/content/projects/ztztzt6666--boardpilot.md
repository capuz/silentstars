---
repo: "ztztzt6666/boardpilot"
name: "boardpilot"
description: "A constraint-locked hardware design agent for JLCEDA Pro (嘉立创EDA专业版), covering requirements→schematic→PCB→Gerber, with DRC, incremental ECO, and reproducible evidence."
originalDescription: "面向嘉立创EDA专业版的约束锁定式硬件设计 Agent：需求→原理图→PCB→Gerber，含 DRC、增量 ECO 与可复现证据。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ztztzt6666/boardpilot"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-agents", "easyeda", "eda", "hardware-design", "jlcpcb", "llm", "mcp", "oshwhub", "pcb", "constraint-lock"]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-12-04T09:35:50Z"
lastCommitAt: "2026-12-14T09:40:45Z"
lastReleaseAt: "2026-12-04T11:32:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 43
maintainers: ["ztztzt6666"]
openGraphImageUrl: "https://opengraph.githubassets.com/ee2cc285ecf5d3bfdb72478140b75d360f1846928d1c1b91c8244538382b644a/ztztzt6666/boardpilot"
---

# BoardPilot（板舵手）

> A hardware design agent for JLCEDA Pro (嘉立创EDA专业版) featuring constraint locking, incremental revision, and closed-loop re-verification.
>
> Competition topic: `#嘉立创EDA AI生态热身赛`

BoardPilot currently validates the workflow of turning a constrained design spec into an editable JLCEDA project. A model planner, run across a case matrix, converts case descriptions into a schema-constrained spec. A deterministic engine then handles pin reading, net connection, DRC re-verification, PCB import, and manufacturing file export. Requirement changes are handled through constraint locks, minimal revisions, and re-verification of affected items.

**Project positioning**: BoardPilot focuses on constraint locking, incremental ECO, and closed-loop re-verification. It demonstrates how a revision preserves design intent, analyzes the scope of impact, and leaves reproducible verification evidence. The current cases cover low-frequency small circuits, JLCEDA project generation, and manufacturing file export.
