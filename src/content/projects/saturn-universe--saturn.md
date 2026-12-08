---
repo: "Saturn-Universe/Saturn"
name: "Saturn"
description: "Saturn - Every security framework can be a Mode."
originalDescription: "Saturn - Every security framework can be a Mode."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Saturn-Universe/Saturn"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 5
forks: 2
openIssues: 1
closedIssues: 66
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-01T06:50:32Z"
lastCommitAt: "2026-12-08T18:00:58Z"
lastReleaseAt: "2026-12-01T16:21:54Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 70
maintainers: ["mick0960"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f30976d7c7608f2820de536653452d2485c78e217bf9e58937cdcc94c6b5b44/Saturn-Universe/Saturn"
discussionCount: 0
---

A local multi-agent runtime for security analysis and engineering workflows. Built on [Cordis](https://github.com/cordiverse/cordis), it assembles hot-swappable Modes, natively integrates a zero-credential container sandbox, multi-agent event sourcing, and multi-role remote team collaboration.

## Quick Start

Run the following two commands in your project directory. Requires Node.js 26 or later.

```bash
npm install -g @saturn-universe/cli
saturn
```

On first launch, follow the prompts to connect a model, then try handing Saturn a task.

> Look at how this project starts, and write a local run guide for a colleague who is taking it over for the first time.

**One-command install of the CLI and container image** (running directly on the host needs no Docker; if Docker isn't started, image pulling is skipped automatically. You can also pass `--no-docker` / `-NoDocker` to skip it, or `--registry` / `-Registry` to specify an npm mirror source):

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/Saturn-Universe/Saturn/main/install.sh | bash
```
