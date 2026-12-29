---
repo: "starci183/starci-harness"
name: "starci-harness"
description: "Contracts, clean verify and routing for AI coding agents: the agent that does the work never judges it."
readmeQualityOk: true
url: "https://github.com/starci183/starci-harness"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["ai-agents", "code-quality", "harness", "llm", "typescript"]
stars: 19
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-10-26T15:51:05Z"
lastCommitAt: "2026-12-29T17:46:58Z"
lastReleaseAt: "2026-10-28T18:50:05Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 70
undervaluedScore: 44
maintainers: ["starci183"]
openGraphImageUrl: "https://opengraph.githubassets.com/b93ac881ae8d03af55faafab3bdc6511b552017faf0cb17fe6dc94e39b85c3fc/starci183/starci-harness"
---

# StarCi harness

[Explore the task CRUD example](https://github.com/starci183/starci-harness/blob/HEAD/example/README.md) with its GraphQL API, web app and scaffold. Copy it into a separate repository before installing dependencies.

StarCi provides a CLI for editing and checking apps in isolated Git worktrees, operating hosts and publishing releases.
It also ships the coding and UI conventions; [contexts/index/main.md](https://github.com/starci183/starci-harness/blob/HEAD/contexts/index/main.md) says what to read for each task.

This repository is public: it tracks no secret, and CI reads its tokens from GitHub secrets only.

Start with [what to read for a task](https://github.com/starci183/starci-harness/blob/HEAD/contexts/index/main.md); to change this repository, [CONTRIBUTING.md](https://github.com/starci183/starci-harness/blob/HEAD/CONTRIBUTING.md).

## Install

Use Node 24 and Git. Install `gh` for CI queries and Docker for browser tests.

```sh
npx starci-harness explain        # run it once, nothing installed
npm i -g starci-harness           # or put `starci` and `starci-harness` on the PATH
```
