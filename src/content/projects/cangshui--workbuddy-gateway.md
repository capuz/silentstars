---
repo: "CangShui/workbuddy-gateway"
name: "workbuddy-gateway"
description: "A Go-based Cli/Web management console for Tencent CodeBuddy account pools, plus an OpenAI-compatible reverse proxy gateway"
originalDescription: "用Go语言写的腾讯 CodeBuddy 账号池Cli/Web管理控制台 + OpenAI 兼容反代网关"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/CangShui/workbuddy-gateway"
language: "Go"
languages: ["Go"]
languagePcts: [84]
stars: 487
forks: 109
openIssues: 1
closedIssues: 26
watchers: 2
contributors: 13
recentReleases: 0
createdAt: "2026-09-03T15:50:21Z"
lastCommitAt: "2026-12-27T12:43:51Z"
lastReleaseAt: "2026-09-15T09:14:31Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 25
maintainers: ["CangShui", "Ronifue", "MikatoMisaka"]
openGraphImageUrl: "https://opengraph.githubassets.com/bce434ba106d623acb1010f1555b2d08f1952f1fed2172e391600756cc0b6611/CangShui/workbuddy-gateway"
---

# WorkBuddy Local Gateway

A cross-platform single-binary gateway written in pure Go with zero CGO dependencies, supporting domestic and international sites, multi-account scheduling, OpenAI / Anthropic protocols, and an optional web console.

## v1.14.50

This release updates the model catalog, account scheduling, and statistics display. It keeps the Go and Node.js test workflow and uses build.ps1 to build 9 targets across Windows, Linux, and macOS. Release packages include a build manifest and a SHA256SUMS checksum file.

## Credits Display

Credits on the web page and in the terminal show at most two decimal places, and whole numbers are not zero-padded. Only the displayed text is formatted; the raw precision of statistics, APIs, and scheduling is preserved. The account pool, statistics, and terminal output have passed Node.js and Go tests.

## Web Account Pool

Removed the "Last Renewed" and "Renewal Failed" columns, while keeping background renewal and logs. Existing Go and Node.js tests pass; headers, data rows, and empty tables are now uniformly 14 columns. Deployed and verified the online resources.
