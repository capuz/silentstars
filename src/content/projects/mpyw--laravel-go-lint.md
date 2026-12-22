---
repo: "mpyw/laravel-go-lint"
name: "laravel-go-lint"
description: "Go analyzers for Laravel for Go (go.laravel.com) that find, before the program runs, the mistakes it would panic on at run time"
readmeQualityOk: true
url: "https://github.com/mpyw/laravel-go-lint"
homepage: "http://mpyw.me/laravel-go-lint/"
language: "Go"
languages: ["Go"]
languagePcts: [85]
topics: ["go", "golang", "laravel", "linter", "static-analysis"]
stars: 5
forks: 0
openIssues: 17
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-12-09T12:15:03Z"
lastCommitAt: "2026-12-22T20:14:13Z"
lastReleaseAt: "2026-12-18T03:32:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 81
undervaluedScore: 52
maintainers: ["mpyw"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1489847618/8fc4de90-10bb-4a44-a09e-a4b6d4e7a63c"
---

Go analyzers for [Laravel for Go](https://go.laravel.com) that find, before the program runs, the mistakes the framework would panic on at run time. They check the framework area by area: models, factories, scheduling, database queries, and part of routing, authentication and validation today, with web requests, queues and the other areas planned. [What it checks](#what-it-checks) lists every area, with a page for each.

## Overview

> **Important**
>
> The analyzers mirror `go.laravel.com` `v0.4.0`: its rules, and its panic messages word for word. Another version may check other things, or say them in other words.

For example, `model` takes relationship and column names as strings, and reads `model` and `db` struct tags with reflection. A wrong name compiles. The framework panics the first time the code runs.
