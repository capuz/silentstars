---
repo: "balmli/no.almli.utilitycost"
name: "no.almli.utilitycost"
description: "App to calculate Norwegian electricity and grid costs for Athom Homey"
readmeQualityOk: true
url: "https://github.com/balmli/no.almli.utilitycost"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["athom", "electricity", "homey", "costs", "grid", "utility"]
stars: 13
forks: 13
openIssues: 0
closedIssues: 0
watchers: 6
contributors: 12
recentReleases: 0
createdAt: "2021-12-15T13:28:49Z"
lastCommitAt: "2026-12-06T12:27:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 90
undervaluedScore: 45
maintainers: ["balmli"]
openGraphImageUrl: "https://opengraph.githubassets.com/acd7d27df216fc7dab265ce25a6122cbf3699d41bb883f87e3aa71a3c12176a9/balmli/no.almli.utilitycost"
---

# Norwegian Electricity Bill

Homey app for calculating electricity and grid costs in Norway. The app tracks consumption, pulls Nord Pool spot prices (now quarter-hour aware), and keeps grid tariffs in sync so automations can react to real-time costs.

## Overview
- Built with the Homey Apps SDK v3 and TypeScript.
- Provides flow cards for updating consumption, spot price, and grid configuration.
- Handles 15-minute Nord Pool slots, exposing slot metadata (`startsAt`, `endsAt`, `durationMinutes`) to downstream consumers.
- Calculates derived metrics such as total cost, grid capacity levels, and financial support.
- Ships with grid company tariff data and utilities in `data/` and `lib/`.

## Prerequisites
- Node.js 24 (the Node.js version Homey runs apps on).
- Homey CLI (`npm install -g homey`) for validation and deployment.
- Access to a Homey Pro/Cloud environment if you plan to run or debug the app.
