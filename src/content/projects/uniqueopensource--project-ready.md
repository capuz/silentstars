---
repo: "uniqueopensource/project-ready"
name: "project-ready"
description: "Check a project's dependencies, Node.js version and environment setup from the terminal."
readmeQualityOk: true
url: "https://github.com/uniqueopensource/project-ready"
homepage: "https://uniqueoss.com/docs/project-ready"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [58, 40]
topics: ["cli", "dependency-management", "developer-onboarding", "developer-tools", "nodejs", "npm"]
stars: 1
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-11-25T11:33:22Z"
lastCommitAt: "2026-12-30T09:42:52Z"
lastReleaseAt: "2026-11-25T11:39:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 31
maintainers: ["KPhanindraReddy"]
openGraphImageUrl: "https://opengraph.githubassets.com/e254a465cd4f2d2726ff4ee5595709d9bda198fbfe8be8741cdf849fc238c752/uniqueopensource/project-ready"
discussionCount: 0
promoted: true
postedAt: "2026-12-14T10:15:36.710Z"
---

# Project Ready

Check a repository for missing packages, incompatible Node.js versions and missing environment variables. The CLI groups results by project folder and shows what to fix in a terminal table.

## Quick start

With Node.js 22 or newer, open a terminal in the repository you want to inspect and run:

```sh
npx @unique50101/project-ready@beta
```

[View the beta on npm](https://www.npmjs.com/package/@unique50101/project-ready)

## Run with Docker

No Node.js or Python needed. From the repository you want to inspect:

```sh
docker run --rm -v "${PWD}:/work" $(docker build -q https://github.com/uniqueopensource/project-ready.git)
```

The first run builds the image from this repository, so it takes a little longer. The command is the same in Bash, zsh and PowerShell.

## See a setup problem get fixed

Tried it on your own repository? [Report a missed check or false alarm](https://github.com/uniqueopensource/project-ready/issues/new?template=scan-feedback.yml).
