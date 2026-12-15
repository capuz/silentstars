---
repo: "VesperaZephyr/agent-skills"
name: "agent-skills"
description: "Somes skills for agents."
originalDescription: "Somes skills for agents."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/VesperaZephyr/agent-skills"
language: "Python"
languages: ["Python"]
languagePcts: [93]
stars: 16
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-23T08:55:50Z"
lastCommitAt: "2026-12-15T17:00:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 34
maintainers: ["VesperaZephyr"]
openGraphImageUrl: "https://opengraph.githubassets.com/36ba3abde3cd3bf3ab518455a2334ae118b6bb055af6bbae61abcd2123e5a1f2/VesperaZephyr/agent-skills"
---

# agent-skills

A set of agent skills for **mathematical writing, mathematical document processing**, and **course exam preparation**. Each directory is an independent skill with `SKILL.md` as its entry point, optionally including `references/`, `scripts/`, and `assets/` as needed. It is not tied to any specific agent runtime: WorkBuddy, Codex, Claude Code, or any agent that supports this loading mechanism can use them directly.

This repository collects workflows, review methods, and supporting tools. Some skills provide executable scripts, while others are mainly method descriptions. For the actual directory structure, dependencies, and scope of use, see each skill's README and `SKILL.md`.

## Skill List

### 1. Math Book LaTeX: Re-typesetting / Translation / Auditing

High-fidelity re-typesetting and Chinese translation of mathematical monographs, along with a set of specialized audit skills for "page-by-page verification against the original book". Under the two main control skills (re-typesetting and translation) are several audit sub-skills, forming a closed loop.
