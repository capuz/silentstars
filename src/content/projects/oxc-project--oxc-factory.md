---
repo: "oxc-project/oxc-factory"
name: "oxc-factory"
description: "Software Factory"
readmeQualityOk: true
url: "https://github.com/oxc-project/oxc-factory"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 136
forks: 4
openIssues: 10
closedIssues: 12
watchers: 0
contributors: 12
recentReleases: 0
createdAt: "2026-11-27T03:59:37Z"
lastCommitAt: "2026-12-10T18:10:35Z"
status: "thriving"
tags: ["funded"]
healthScore: 91
undervaluedScore: 26
maintainers: ["Dunqing", "oxc-captain[bot]", "Boshen"]
openGraphImageUrl: "https://opengraph.githubassets.com/f7180689d1ae09002cb257d6e4d8caf588a788c0051bcae4d0935401f6584c4c/oxc-project/oxc-factory"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/oxc"]
---

# oxc-factory

An autonomous software factory for open source projects: AI agents that do a project's routine maintenance without a human in the loop. They upgrade dependencies, triage issues and fix bugs, review pull requests, and plan and build larger changes a maintainer approves, and the factory merges their work when its rules allow. It runs on Cloudflare.

**This repository's factory:** [oxc-factory.bchen-individual-account.workers.dev](https://oxc-factory.bchen-individual-account.workers.dev) shows every agent's runs, steps and logs. It is behind Cloudflare Access, so sign in to see it. The agents' own Worker, `factory.bchen-individual-account.workers.dev`, has no pages: it answers only the GitHub events and manual runs sent to it, and `Not found` to anything else.

**It dogfoods itself.** The factory maintains this repository. If a job here has no agent, we build one.
