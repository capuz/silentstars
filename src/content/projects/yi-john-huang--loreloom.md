---
repo: "yi-john-huang/loreloom"
name: "loreloom"
description: "An AI-first Obsidian vault framework that weaves sources into living knowledge."
readmeQualityOk: true
url: "https://github.com/yi-john-huang/loreloom"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 40
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-18T05:37:25Z"
lastCommitAt: "2026-12-29T13:40:22Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 74
undervaluedScore: 13
maintainers: ["yi-john-huang"]
openGraphImageUrl: "https://opengraph.githubassets.com/c0f918e40e6034eb1683bdc33c285906ee75e4a9570f019ec76c72c8178beb46/yi-john-huang/loreloom"
---

# Loreloom

An AI-first Obsidian vault framework that weaves captured sources into an agent-maintained wiki and a connected multi-topic graph.

The framework treats Markdown as the durable source format and separates raw evidence from the pages an agent writes about it. It is intentionally model-agnostic: your vault should outlive any particular AI provider.

> **Important**
>
> This repository contains example content only. Create a new private repository from this template before adding personal or copyrighted material.

## 使用範圍 / Scope of use

Each vault has one kind. `kind` in `pyproject.toml` says which one.

| | Personal vault | Work vault |
|---|---|---|
| Setting | `kind = "personal"`, the default | `kind = "work"` |
| Content | Notes about one life: learning, health, travel, food, hobbies, money | The products of one company: decisions, designs, releases, handoffs |
| Who reviews | The owner | Each person in `reviewers` |
