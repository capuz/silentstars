---
repo: "minorun365/minorun-marp-skill"
name: "minorun-marp-skill"
description: "Claude Code skill for creating conference presentation slides with Marp"
originalDescription: "Marpで登壇スライドを作るClaude Codeスキル"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/minorun365/minorun-marp-skill"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [59, 23]
topics: ["agent-skills", "claude-code", "marp", "presentation"]
stars: 440
forks: 15
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2026-09-20T13:48:09Z"
lastCommitAt: "2026-12-29T08:06:26Z"
status: "thriving"
tags: []
healthScore: 78
undervaluedScore: 5
maintainers: ["minorun365"]
openGraphImageUrl: "https://opengraph.githubassets.com/d3dd0ef6c845b4af8eb77a70767b189937f18f1c0e84d6946f10fbd35a54a0d2/minorun365/minorun-marp-skill"
---

# minorun-marp-skill

A skill that bundles the rules for story, wording, diagrams, and whitespace when creating presentation slides with Marp. It can be used with AI agents that support skills, such as Claude Code and Codex.

When you have an AI write slides, the appearance is often polished but the content tends to be thin. The author [@minorun365](https://x.com/minorun365) consolidated the instructions they repeatedly gave to an agent while creating their own presentation materials into rules, inspection scripts, and a theme.

## File structure

The main body of the skill is in `skills/minorun-marp`. `examples/broken` is a deliberately broken deck for checking whether the inspection reacts.

| Location | Contents |
|---|---|
| `SKILL.md` | What to always follow and the order of work. Read one of the 8 files in `references/` depending on the task |
| `theme/minorun-glass.css` | A theme with translucent frosted-glass-style cards layered over a pale turquoise background |
| `tools/` | Inspection scripts that measure exported PDFs, manuscripts, and SVGs, and `check-all.py`, which runs them all together |
| `sample/` | Sample deck |
