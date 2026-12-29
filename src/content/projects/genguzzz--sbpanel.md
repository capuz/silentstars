---
repo: "genguzzz/sbpanel"
name: "sbpanel"
description: "sing-box proxy panel: master/node split, exact per-connection traffic analytics, themeable subscriptions, MCP API"
readmeQualityOk: true
url: "https://github.com/genguzzz/sbpanel"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [56, 39]
stars: 28
forks: 13
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-11-15T01:17:50Z"
lastCommitAt: "2026-12-29T17:50:21Z"
lastReleaseAt: "2026-11-18T12:48:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 47
maintainers: ["genguzzz", "dependabot[bot]", "billzhong"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd8d12d63fbd4c04cce07f13d8dd781fc82aafae78995499773d09170bab1872/genguzzz/sbpanel"
---

# sbpanel

**English** | [简体中文](https://github.com/genguzzz/sbpanel/blob/HEAD/README.zh-CN.md)

A proxy management panel built on **sing-box**. The master and the nodes are deployed separately, and every connection is counted exactly, so traffic analytics are built in (no separate Neko Master needed).

> The UI is currently in Chinese. Design notes are in [docs/DESIGN.md](https://github.com/genguzzz/sbpanel/blob/HEAD/docs/DESIGN.md).

## Features

| Area | What you get |
|---|---|
| **Nodes** | One-line enrollment (one-time token + CSR, certificate signed by the panel's own CA, mTLS over TLS 1.3). Nodes dial the master, so they can sit behind NAT. Automatic certificate renewal, revocation on delete. CPU, memory, live throughput and monthly quota per node (80% / 100% alerts). |
