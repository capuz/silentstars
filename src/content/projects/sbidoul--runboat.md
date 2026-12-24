---
repo: "sbidoul/runboat"
name: "runboat"
description: "A simple runbot lookalike on kubernetes. Main goal is replacing the OCA runbot."
readmeQualityOk: true
url: "https://github.com/sbidoul/runboat"
language: "Python"
languages: ["Python"]
languagePcts: [84]
topics: ["kubernetes", "odoo", "python", "hacktoberfest"]
stars: 167
forks: 79
openIssues: 22
closedIssues: 40
watchers: 18
contributors: 6
recentReleases: 0
createdAt: "2021-10-16T09:09:52Z"
lastCommitAt: "2026-12-24T10:50:31Z"
lastReleaseAt: "2025-11-30T10:57:48Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero"]
healthScore: 85
undervaluedScore: 43
maintainers: ["sbidoul", "dependabot[bot]", "maisim"]
openGraphImageUrl: "https://opengraph.githubassets.com/9f2e846ad6aa640ab72d30a138fba7708cdb90837bb6f9bf277d2cf8ae3566a5/sbidoul/runboat"
discussionCount: 13
---

# runboat ☸️

A simple Odoo runbot lookalike on kubernetes. Main goal is replacing the OCA runbot.

## Principle of operation

This program is a Kubernetes operator that manages Odoo instances with pre-installed
addons. The addons come from commits on branches and pull requests in GitHub
repositories. A deployment of a given commit of a given branch or pull request of a
given repository is known as a build.

Runboat has the following main components:

- An in-memory database of deployed builds, with their current status.
- A REST API to list builds and trigger new deployments as well as start, stop, redeploy
  or undeploy builds.
- A GitHub webhook to automatically trigger new builds on pushes to branches and pull
  requests of supported repositories and branches (configured via regular expressions).
- A controller that performs the following tasks:
