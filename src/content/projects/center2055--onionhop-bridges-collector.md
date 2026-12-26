---
repo: "center2055/OnionHop-Bridges-Collector"
name: "OnionHop-Bridges-Collector"
description: "Hourly-collected, TCP-tested Tor bridges (obfs4/webtunnel/vanilla) for OnionHop"
readmeQualityOk: true
url: "https://github.com/center2055/OnionHop-Bridges-Collector"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 46
forks: 6
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-28T19:04:59Z"
lastCommitAt: "2026-12-26T20:47:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 36
maintainers: ["github-actions[bot]", "center2055"]
openGraphImageUrl: "https://opengraph.githubassets.com/030e85aa24b6f07a2308bd587e75b17065833546ce4d7333adcb9870f3889c95/center2055/OnionHop-Bridges-Collector"
---

# OnionHop Bridges Collector

Automatically collects, validates and archives Tor bridges for the
[OnionHop](https://github.com/center2055/OnionHop) app. A GitHub Action runs
hourly to fetch fresh bridges from the official Tor Project and community
sources, then TCP/TLS-tests them.

_Last updated: 2026-12-26 20:47 UTC_

## Pooled transports

These have large, rotating bridge pools that the Tor Project and community
sources distribute, so they are scraped fresh and connectivity-tested each run.
