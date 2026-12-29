---
repo: "Spoon94/skill-vault"
name: "skill-vault"
description: "Curated Agent Skills for AI coding agents — Claude Code, Codex CLI, Copilot CLI, Gemini CLI and OpenCode. Each skill is a self-contained SKILL.md following the Agent Skills spec."
readmeQualityOk: true
url: "https://github.com/Spoon94/skill-vault"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [63, 25]
topics: ["agent-skills", "agentic-coding", "ai-agents", "claude-code", "codex-cli", "copilot-cli", "developer-tools", "gemini-cli", "opencode", "prompt-engineering"]
stars: 6
forks: 1
openIssues: 1
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-11T15:32:08Z"
lastCommitAt: "2026-12-29T14:33:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 60
maintainers: ["Spoon94"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f0029a569840c715f926b5b70b1e5b13c86661ef8aff8d35d1feadc14f69f74/Spoon94/skill-vault"
---

[English](https://github.com/Spoon94/skill-vault/blob/HEAD/README.md) | [中文](https://github.com/Spoon94/skill-vault/blob/HEAD/README.zh.md)

# skill-vault

> A personally collected and organized collection of **Agent Skills** for AI coding assistants, grouped by source/topic and ready to use out of the box.

Each skill is a self-contained directory. The directory holds `SKILL.md` and the resources it uses (scripts, templates, reference docs). Every skill follows the [Agent Skills specification](https://agentskills.io/specification). Any AI coding assistant that is compatible with skills — Claude Code, Codex CLI, Copilot CLI, Gemini CLI, OpenCode, and others — can load and invoke it.

## Quick start

```bash
git clone https://github.com/Spoon94/skill-vault.git
cp -r skill-vault/git-commit ~/.claude/skills/     # Claude Code + git-commit as an example
```

**See [INSTALL.md](https://github.com/Spoon94/skill-vault/blob/HEAD/INSTALL.md) for the complete installation steps** (per-platform directories, symlinking, bulk installation, nested paths).
