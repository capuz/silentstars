---
repo: "aiur-team/aiur"
name: "aiur"
description: "AI Unit Runtime for Executors."
readmeQualityOk: true
url: "https://github.com/aiur-team/aiur"
language: "Elixir"
languages: ["Elixir"]
languagePcts: [81]
stars: 5
forks: 4
openIssues: 71
closedIssues: 4814
watchers: 0
contributors: 9
recentReleases: 5
createdAt: "2026-05-18T00:26:04Z"
lastCommitAt: "2026-12-27T14:15:11Z"
lastReleaseAt: "2026-10-27T07:25:26Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 82
maintainers: ["its-applekid", "its-everdred"]
openGraphImageUrl: "https://opengraph.githubassets.com/b5e6903e49047a3cc808fafbf431fc3599b90605991c9e7c1ef12006a020fe14/aiur-team/aiur"
---

# AIUR

Oversee a fleet of coding agents that coordinate via events.

[V1 implementation plan and agent handoff](https://github.com/aiur-team/aiur/blob/v1/V1.md) covers proposed work on the independent `v1` branch. The installation instructions below are for the released CLI.

The [research index](https://github.com/aiur-team/aiur/blob/main/docs/research/README.md) connects earlier designs, incident reports and the decisions behind V1.

## Install

```bash
npm install --global aiur-cli
```

## Usage

```bash
cd your-repo
aiur init     # interactive setup wizard
aiur
```

`aiur init` scaffolds `.aiur/config` and provisions the repo: tracker and
repository, agent backends and routing, concurrency and turn limits, the GitHub
token, and the `agent:*` lifecycle labels. Re-running resumes from your saved
answers. When setup finishes, label the issues you want worked `agent:todo` and
run `aiur`.
