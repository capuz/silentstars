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
topics: ["cli", "dependency-management", "developer-onboarding", "developer-tools", "nodejs", "npm", "command-line-tool", "dependencies", "diagnostics", "docker"]
stars: 1
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-11-25T11:33:22Z"
lastCommitAt: "2026-12-31T08:30:18Z"
lastReleaseAt: "2026-11-25T11:39:58Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 51
maintainers: ["KPhanindraReddy", "claude", "durgeshmatam"]
openGraphImageUrl: "https://opengraph.githubassets.com/2289114a8fd7094608643fc8daedc88ee3e3767f7e0d642120b240baea96be6c/uniqueopensource/project-ready"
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
docker run --rm -v "${PWD}:/work" uniqueoss/project-ready
```

The command is the same in Bash, zsh and PowerShell.

## See a setup problem get fixed

Tried it on your own repository? [Report a missed check or false alarm](https://github.com/uniqueopensource/project-ready/issues/new?template=scan-feedback.yml).

## Example scan

In this scan, the functions folder declares Firebase packages that the scanner could not find locally. Its environment template also lists keys that are missing from the checked environment. The last column suggests a next step for each row.
