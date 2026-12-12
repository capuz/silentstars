---
repo: "conorbronsdon/agent-skill-builder"
name: "agent-skill-builder"
description: "A skill that builds agent skills — and doesn't rot. Spec-current frontmatter plus a validator that fails on drift."
readmeQualityOk: true
url: "https://github.com/conorbronsdon/agent-skill-builder"
homepage: "https://conorbronsdon.com/go/agent-skill-builder"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["agent-skills", "ai-agents", "claude-code", "claude-skills", "developer-tools", "python", "validator"]
stars: 7
forks: 0
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-13T20:14:18Z"
lastCommitAt: "2026-12-12T21:30:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 69
undervaluedScore: 13
maintainers: ["conorbronsdon", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1299698822/bd61f838-5adc-4532-903d-38596d931ae0"
fundingLinks: ["GITHUB:https://github.com/conorbronsdon", "BUY_ME_A_COFFEE:https://buymeacoffee.com/conorbronsdon"]
---

# agent-skill-builder

> **Maintenance mode.** This project is stable and receives security fixes. New features aren't planned, but issues and pull requests are still welcome.

A Claude Code-first skill builder with portable Agent Skills validation and drift detection that can fail.

     alt="Terminal demo showing the validator pass valid skills and fail a deliberately broken one." />

---

Skill generators age fast. Frontmatter changes, runtime-specific fields leak into portable skills, and structural validators pass because nobody tested whether they can fail.

`agent-skill-builder` handles those as explicit design decisions. It builds Claude Code skills by default, can target the portable [Agent Skills](https://agentskills.io) core, validates each runtime separately, and checks the live Claude Code field set every week.

## What it does

Describe the skill you want in plain language. The builder decides:
