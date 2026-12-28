---
repo: "risan/reksadana-id"
name: "reksadana-id"
description: "Open dataset, read-only API, and web explorer for Indonesian mutual funds (reksa dana), benchmarks, gold, crypto, and Bank Indonesia macro data."
readmeQualityOk: true
url: "https://github.com/risan/reksadana-id"
homepage: "https://reksadana.risanb.com"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [67]
stars: 20
forks: 11
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2021-01-06T14:40:16Z"
lastCommitAt: "2026-12-28T07:54:47Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 99
undervaluedScore: 74
maintainers: ["github-actions[bot]", "risan"]
openGraphImageUrl: "https://opengraph.githubassets.com/7a77f1a2a9d179735ac616e44609a70861fa9bf2ed01a4cf0c78dd9e8b16ee5b/risan/reksadana-id"
---

# Reksadana ID

Open dataset, static API, and web explorer for Indonesian mutual funds (*reksa dana*), built with Astro and updated daily via GitHub Actions.

**Live site:** [reksadana.risanb.com](https://reksadana.risanb.com) (Indonesian at `/`, English at `/en/`)

## Table of Contents

- [Get the Data](#get-the-data)
- [What's Included](#whats-included)
- [API Reference](#api-reference)
- [Run Locally](#run-locally)
- [Updating the Data](#updating-the-data)
- [Deployment](#deployment)
- [Error Reports](#error-reports)
- [Sources & Credits](#sources--credits)

## Get the Data

Everything is free to use with no API key or login:

1. **Read directly from this repo** — all raw files are CSV and JSON under `data/`. Start with `data/funds.csv` for the master list of funds.
2. **Download ZIP archives** — grab per-source archives at [reksadana.risanb.com/download/](https://reksadana.risanb.com/download/) (`/download/<name>.zip`).
3. **Call the read-only API** — static JSON and CSV endpoints with open CORS (`Access-Control-Allow-Origin: *`), documented at [reksadana.risanb.com/api/](https://reksadana.risanb.com/api/).
