---
repo: "zooniverse/front-end-monorepo"
name: "front-end-monorepo"
description: "A rebuild of the front-end for zooniverse.org"
readmeQualityOk: true
url: "https://github.com/zooniverse/front-end-monorepo"
homepage: "https://www.zooniverse.org"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["zooniverse", "hacktoberfest"]
stars: 114
forks: 33
openIssues: 310
closedIssues: 1505
watchers: 11
contributors: 33
recentReleases: 0
createdAt: "2018-04-16T08:34:38Z"
lastCommitAt: "2026-12-29T17:36:34Z"
status: "thriving"
tags: ["legacy_hero", "community_hub"]
healthScore: 95
undervaluedScore: 48
maintainers: ["kieftrav", "goplayoutside3", "mcbouslog"]
openGraphImageUrl: "https://opengraph.githubassets.com/725c06bbc6e083ac2eddee7a7f28c092450ff15aeafa53869167a0fc77dd0c57/zooniverse/front-end-monorepo"
discussionCount: 53
---

# Zooniverse Front-End Monorepo

---

**Table of Contents**

- [Monowhat?](#monowhat)
- [Requirements](#requirements)
- [Getting started](#getting-started)
- [Packages](#packages)
- [Conventions](#conventions)
- [Deployment](#deployment)
- [License](#license)

## Monowhat?

Learn more about this codebase in its [Wiki](https://github.com/zooniverse/front-end-monorepo/wiki).

This monorepo is managed with pnpm Workspaces. Workspaces allow us to maintain package modularity for javascript projects that have interdependency. Organizationally, they allow us to track issues, pull requests, and progress for all related packages in one place.

## Requirements

- [Browser support](https://github.com/zooniverse/front-end-monorepo/blob/HEAD/docs/arch/adr-4.md)
- Node 26
- Git
- pnpm

Node, git, and pnpm can be installed through [homebrew](https://brew.sh/) on MacOS. If you need to support more than one version of node at the same time, you can consider installing it though [nvm](https://github.com/nvm-sh/nvm) instead of homebrew

## Getting started

### Debugging the production release

Make sure you have pulled the latest production version.

```sh
git pull --tags -f
```
