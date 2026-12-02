---
repo: "simonw/package-stats"
name: "package-stats"
description: "Download statistics for my PyPI packages"
readmeQualityOk: true
url: "https://github.com/simonw/package-stats"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 12
forks: 2
openIssues: 0
closedIssues: 7
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2020-12-11T02:39:26Z"
lastCommitAt: "2026-12-01T23:51:11Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 88
undervaluedScore: 72
maintainers: ["simonw"]
openGraphImageUrl: "https://opengraph.githubassets.com/135cad473d3a28870c36c498ba56a5e3e4ad3fad288c4c69829909c226a5c5a5/simonw/package-stats"
fundingLinks: ["GITHUB:https://github.com/simonw"]
---

# package-stats

Uses a GitHub Action to fetch download stats for my Python packages from https://pypistats.org/

Data from this repo is published as a database table here: https://datasette.io/content/stats

## How it works

The workflow runs once an hour. Each run fetches stats for the 1/24 of the packages that were fetched longest ago, as recorded in `last_fetched.json`, so every package is refreshed roughly once a day. The list of packages comes from `plugin_repos.yml` and `tool_repos.yml` in [simonw/datasette.io](https://github.com/simonw/datasette.io).
