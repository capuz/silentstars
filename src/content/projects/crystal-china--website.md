---
repo: "crystal-china/website"
name: "website"
description: "Crystal China website"
readmeQualityOk: true
url: "https://github.com/crystal-china/website"
homepage: "https://crystal-china.org"
language: "Crystal"
languages: ["Crystal"]
languagePcts: [92]
stars: 6
forks: 1
openIssues: 0
closedIssues: 7
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-09-02T17:46:52Z"
lastCommitAt: "2026-12-09T17:12:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 84
maintainers: ["zw963"]
openGraphImageUrl: "https://opengraph.githubassets.com/940885d82f9764d8feabb48c2a806b39caf6ab46f73f2ab37491b4406616a791/crystal-china/website"
discussionCount: 1
---

# The website for https://crystal-china.org

# Development

## Development dependencies

- Crystal and Shards
- [Lucky CLI](https://luckyframework.org/guides/getting-started/installing)
- PostgreSQL client tools
- Bun
- Podman (required by the scripts; Docker compatibility is not guaranteed)

## Running locally

1. Install [Crystal](https://crystal-lang.org/install/) and the development dependencies above.

2. From the project root, start PostgreSQL with PGroonga and initialize the app:

   ```bash
   script/deps.sh
   crystal run script/setup.cr
   ```
3. Run `lucky dev` to start the app

# Deployment

**No local Crystal, Shards or Bun installation is needed for deployment only; Podman runs them all in containers.** Basic Linux tools and cross-architecture emulation are still required as shown below.

Frontend assets are embedded in the static binary. Markdown files remain external and can be updated without rebuilding.

## Rootless Podman Quadlet (recommended)

This example builds on AMD64 Arch Linux and deploys to an ARM64 Raspberry Pi 5 running Debian 13 with systemd, reachable with `ssh pi`.
