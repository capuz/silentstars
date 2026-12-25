---
repo: "uniqueopensource/project-ready"
name: "project-ready"
description: "Check a project's dependencies, Node.js version and environment setup from the terminal."
readmeQualityOk: true
url: "https://github.com/uniqueopensource/project-ready"
homepage: "https://uniqueoss.com/docs/project-ready"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [59, 41]
topics: ["cli", "dependency-management", "developer-onboarding", "developer-tools", "nodejs", "npm"]
stars: 1
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-11-25T11:33:22Z"
lastCommitAt: "2026-12-11T05:28:18Z"
lastReleaseAt: "2026-11-25T11:39:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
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

## See a setup problem get fixed

Tried it on your own repository? [Report a missed check or false alarm](https://github.com/uniqueopensource/project-ready/issues/new?template=scan-feedback.yml).

## Example scan

In this scan, the functions folder declares Firebase packages that the scanner could not find locally. Its environment template also lists keys that are missing from the checked environment. The last column suggests a next step for each row.
