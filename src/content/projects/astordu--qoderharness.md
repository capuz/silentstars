---
repo: "astordu/qoderharness"
name: "qoderharness"
description: "A set of software engineering skills, plus an automated programming coding framework."
originalDescription: "一套软件工程skills，以及自动化编程coding框架"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/astordu/qoderharness"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [95]
stars: 40
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-23T03:10:52Z"
lastCommitAt: "2026-12-22T08:52:55Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 71
undervaluedScore: 13
maintainers: ["claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/49fee6acb17dc8b97a16c7560d7196969f29ebec7b60bcca83937d389dda3db2/astordu/qoderharness"
---

# Qoder Harness

An engineering skills collection for [Qoder](https://qoder.com), plus the **Ralph** unattended automated programming loop.

> Inspired by and built on the skill system from [mattpocock/skills](https://github.com/mattpocock/skills). Here it is localized into Chinese, adapted for Qoder compatibility, and extended with automated programming.

## Directory Structure

```
.
├── .qoder/
│   ├── skills/         # Engineering skills (invoked via slash commands)
│   ├── references/     # Reference materials shared by multiple skills
│   ├── agents/         # Custom subagents (code review, plan extraction, etc.)
│   └── hooks/          # Qoder hook compatibility layer
├── .githooks/          # Git pre-commit / pre-push hooks
├── .github/workflows/  # GitHub Actions deterministic checks
├── .gitlab-ci.yml      # GitLab CI deterministic checks
├── scripts/            # Git Hooks installation and project quality check entry point
├── ralph-github/       # Ralph loop — GitHub version
└── ralph-gitlab/       # Ralph loop — GitLab version
```
