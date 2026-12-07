---
repo: "Osipchuk/agent-skills"
name: "agent-skills"
description: "A library of reusable skills for AI coding agents, plus the askill CLI installer"
readmeQualityOk: true
url: "https://github.com/Osipchuk/agent-skills"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ai-agents", "claude", "claude-code", "cli", "developer-tools", "llm", "python", "skills"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-22T08:33:53Z"
lastCommitAt: "2026-12-07T14:04:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 21
maintainers: ["Osipchuk", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/16085bc7ce4730f0ab9176770ec10d8be641224a64487f6085719f119b425e6a/Osipchuk/agent-skills"
---

# agent-skills

A library of reusable **skills** for AI coding agents — plus **`askill`**, a small CLI that installs them into your agent's environment.

A *skill* is a self-contained folder (a `SKILL.md` plus optional scripts and references) that teaches an agent a repeatable workflow. This repo collects skills under [`skills/`](https://github.com/Osipchuk/agent-skills/blob/HEAD/skills/), describes them in a manifest ([`manifest/registry.json`](https://github.com/Osipchuk/agent-skills/blob/HEAD/manifest/registry.json)), and ships an installer so any agent — Claude Code first — can pull a skill into `~/.claude/skills/` with one command.

> **Status: early, under active development.** The `askill` core and the `list` / `info` / `install` / `uninstall` / `wizard` commands are implemented and well-tested; a one-line installer and a Claude Code plugin marketplace are live. The remaining commands (`update`, `outdated`, `search`, `validate`, `self-update`) are on the [roadmap](#roadmap).

## Quick install

### In Claude Code — native plugin (recommended)

A trusted, first-class install — no permission prompts, no remote-code-execution dance:
