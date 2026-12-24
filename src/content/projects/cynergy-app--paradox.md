---
repo: "CYNERGY-APP/paradox"
name: "paradox"
description: "A framework-agnostic, neurosymbolic analysis engine for AI agents. Transforms natural-language instructions, workflows, and skills into semantic logic graphs to detect contradictions, ambiguities, logical conflicts, and behavioral deviations."
readmeQualityOk: true
url: "https://github.com/CYNERGY-APP/paradox"
homepage: "https://cyn.ai"
language: "Go"
languages: ["Go", "Vue"]
languagePcts: [42, 38]
topics: ["ai-agents", "contradiction-detection", "go", "llm", "markdown", "neurosymbolic", "static-analysis", "vue", "agents-md", "claude-md"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-06T16:03:52Z"
lastCommitAt: "2026-12-24T10:48:18Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 88
undervaluedScore: 30
maintainers: ["JoshAnderson-CynAi", "mmishalov"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1485951850/e17874e0-9dce-454b-912a-c2a9cb2a20ce"
discussionCount: 1
---

A framework-agnostic, neurosymbolic analysis engine for AI agents. Transforms natural-language instructions, workflows, and skills into semantic logic graphs to detect contradictions, ambiguities, logical conflicts, and behavioral deviations.

## Status

MVP: parsing, graph representation and cross-file conflict detection.

- Ingests a folder of agent Markdown files (SOUL.md, AGENTS.md, CLAUDE.md, workflows, skills).
- Splits each file into heading sections and resolves cross-file links and mentions.
- Keeps references to files outside the folder, such as skills copied in at deploy time, and shows them as placeholders in the flow graph.
- Extracts atomic directives (actor, modality, action, conditions, exceptions, temporal constraints) with a pluggable extractor.
- Stores every run as a snapshot in SQLite.
- Finds directives in one file that contradict directives in another file.
- Shows a structure graph, a flow graph of which file refers to which, a directive graph and a conflict list in the browser.

Cycle analysis and a formal solver are the next phase.

## Screenshots

Click an image to open it at full size.
