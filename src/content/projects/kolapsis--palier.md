---
repo: "kOlapsis/palier"
name: "palier"
description: "Automatic updates for Docker Compose stacks: reads the release notes, has an AI plan the upgrade path (database majors included), applies it step by step with a checkpoint, and rolls back on failure. One Go binary."
readmeQualityOk: true
url: "https://github.com/kOlapsis/palier"
homepage: "https://kolapsis.github.io/palier/"
language: "Go"
languages: ["Go"]
languagePcts: [72]
topics: ["ai", "containers", "devops", "docker", "docker-compose", "golang", "homelab", "llm", "ollama", "rollback"]
stars: 29
forks: 1
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-02T19:55:34Z"
lastCommitAt: "2026-12-28T14:38:27Z"
lastReleaseAt: "2026-11-03T22:25:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 47
maintainers: ["btouchard", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce0d26c0effe6e9b52441762d88ddb2356d39997461d3931bed65b30b2777813/kOlapsis/palier"
---

Palier updates the Docker Compose stacks of a machine on its own. It does more than bump a tag: it reads the release notes of every skipped version, has an AI build a plan, checks that plan, then applies it in steps. If a step fails, the whole stack goes back to the last step that worked.

One Go binary, one container, the Docker socket. No agent, no account, no license key.

---

## The problem

Bumping a tag is easy. What breaks a self-hosted stack is everything else:

- a **required intermediate version** that was skipped;
- a **Compose file that changes**: a removed service, a renamed variable, a replaced base image;
- a **database** that changes major version and refuses to start on the old volume;
- a **dependency** upgraded beyond what the application supports;
- a failure in the middle, leaving a **half-updated** stack.

All of this is written in the release notes. Palier reads them for you.

## What it did on the bench

Every Palier feature is proven in a virtual machine with a real Docker, on real applications.
