---
repo: "Cassiiopeia/projectops"
name: "projectops"
description: "One install: issue → branch → release PR → deploy, with agent skills that drive each step. npx projectops"
readmeQualityOk: true
url: "https://github.com/Cassiiopeia/projectops"
homepage: "https://cassiiopeia.github.io/projectops/"
language: "Python"
languages: ["Python"]
languagePcts: [85]
topics: ["ai-agent", "automation", "ci-cd", "claude-code", "devops", "flutter", "github-actions", "spring-boot", "template", "agent-skills"]
stars: 5
forks: 8
openIssues: 54
closedIssues: 915
watchers: 0
contributors: 13
recentReleases: 9
createdAt: "2025-06-19T01:28:37Z"
lastCommitAt: "2026-12-18T05:45:13Z"
lastReleaseAt: "2026-10-02T10:43:47Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 99
undervaluedScore: 100
maintainers: ["Cassiiopeia", "actions-user"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1004656893/f2d3dbf5-055f-4c0e-a89a-decc6c653a40"
discussionCount: 0
---

**One install: issue → branch → release PR → deploy, with agent skills that drive each step.**

**Everything is handled through issues, and the issue keeps the evidence.**

For solo developers and small teams who ship apps or services from GitHub and would rather not wire versioning, release notes and CI/CD by hand.

[한국어](https://github.com/Cassiiopeia/projectops/blob/HEAD/docs/i18n/README.ko.md) | **English** | [简体中文](https://github.com/Cassiiopeia/projectops/blob/HEAD/docs/i18n/README.zh-CN.md) | [日本語](https://github.com/Cassiiopeia/projectops/blob/HEAD/docs/i18n/README.ja.md)

## Get started

```bash
npx projectops
```

| I want to... | Run this |
|---|---|
| Add it to an existing project | `npx projectops` (interactive wizard, nothing to install first) |
| Start a new project | Click **Use this template** on GitHub (set up in about a minute) |
| Install Agent Skills only | `npx projectops --mode skills` |
| Check the install state (read-only) | `npx projectops --mode doctor` |

Needs Node.js 20.12+ and Git (Agent Skills also need Python 3). npm `latest` is exactly what is on `main`. Every flag: [CLI reference](https://cassiiopeia.github.io/projectops/cli).
