---
repo: "quadcom/Staxx"
name: "Staxx"
description: "Unraid webGUI plugin: manage Docker stacks as standard Compose files"
readmeQualityOk: true
url: "https://github.com/quadcom/Staxx"
language: "JavaScript"
languages: ["JavaScript", "PHP"]
languagePcts: [51, 40]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-13T05:01:05Z"
lastCommitAt: "2026-12-19T16:48:06Z"
lastReleaseAt: "2026-09-13T12:37:11Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 79
undervaluedScore: 42
maintainers: ["quadcom", "actions-user"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce02956fe7760e4e15c14b55a319ee35618089a18e3335ffac1ab95319cf6ea2/quadcom/Staxx"
---

> Version **[00.08.01](https://github.com/quadcom/Staxx/releases)** · [changelog](https://github.com/quadcom/Staxx/blob/HEAD/CHANGELOG.md)

## Why this exists

Unraid describes containers in its own template format. Almost nothing else does. When a project
publishes its setup — and nearly all of them publish a **[compose file](https://compose-spec.io/)**
— you cannot just use it: you retype it into a template, field by field, and hope you read it right.

The obvious fix is to run compose files directly. That works right up until you want to change a
port, and find yourself editing indented text where one stray space breaks the file.

StaXX takes the compose file as it is and draws it as a form. Change the port in a box. The file
underneath stays an ordinary compose file that still runs anywhere.
