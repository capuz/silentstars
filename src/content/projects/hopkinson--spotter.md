---
repo: "hopkinson/spotter"
name: "spotter"
description: "Clarify first, then act; changes come with evidence | Clarify first. Prove after. Remember everything. Risk-aware workflows for Codex / Claude Code / Antigravity"
originalDescription: "先问清，再动手，改完有证据 | Clarify first. Prove after. Remember everything. Risk-aware workflows for Codex / Claude Code / Antigravity"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/hopkinson/spotter"
language: "JavaScript"
languages: ["JavaScript", "HTML"]
languagePcts: [71, 20]
topics: ["agent-skills", "ai-coding", "antigravity", "claude-code", "code-review", "codex", "prompt-engineering", "workflow"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-06T07:48:10Z"
lastCommitAt: "2026-12-15T15:07:44Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 46
maintainers: ["hopkinson"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a44b3d7631d58b1175c3dd4b4d69e0bf1d8a325db6766739f8c9825b1232b9a/hopkinson/spotter"
---

## Why Spotter?

> **The biggest pain point in AI programming is not failing to write code, but “code that becomes a black box and runs out of control.” Traditional AI replies are long and wordy, and they change code without confirmation, so the project turns into a black box, and over time no one dares to touch it.**

Spotter adds three core lines of defense to AI assistants, rejecting pleasantries and black boxes:

1. **Concise by default (Concise Mode)**: The first sentence gives the conclusion directly. Filler such as “Sure / I'm happy to help” is strictly prohibited, deeply nested lists are avoided, and responses aim to fit on one screen. Details are added only when you say “expand.”
2. **Confirm by risk: look before acting**: Clear, local, reversible lightweight changes are made and verified directly. Medium-risk changes show a sketch and a minimal plan first, and work begins after one confirmation. High-risk changes involving permissions, amounts, date semantics, persistence, migrations, or cross-module writes require separate confirmation of the requirements and the implementation before work starts.
3.
