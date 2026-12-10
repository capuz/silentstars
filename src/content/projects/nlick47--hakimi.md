---
repo: "NLick47/hakimi"
name: "hakimi"
description: "A local TLS proxy implemented mainly in Rust, for improving connectivity to commonly used sites from within mainland China. Supports Windows, macOS, Linux, and Android"
originalDescription: "以Rust为核心实现的本地TLS代理，用于改善国内访问常用站点的连通性 支持Windows、macOS、Linux、Android"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/NLick47/hakimi"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
topics: ["android", "ao3", "macos", "macos-app", "pixiv", "windows", "e-henta", "hanime"]
stars: 307
forks: 33
openIssues: 5
closedIssues: 23
watchers: 2
contributors: 1
recentReleases: 10
createdAt: "2026-10-19T13:06:58Z"
lastCommitAt: "2026-12-10T15:52:35Z"
lastReleaseAt: "2026-11-03T09:45:09Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 94
undervaluedScore: 29
maintainers: ["NLick47"]
openGraphImageUrl: "https://opengraph.githubassets.com/950fdf0256b26f40eaed159bdff2ed1f7b32f34f9776ad77c34f5d15c92ce378/NLick47/hakimi"
discussionCount: 0
---

## Preface

hakimi was built alongside [Piku](https://github.com/NLick47/Piku), providing Piku users with frictionless login and registration, especially for Pixiv.

## What is this

hakimi runs on your local machine and optimizes connections to the sites you enable, so they can be reached directly without relying on relay servers from within China.

It depends on trusting a local certificate: when sites are identified and interfered with at the TLS layer, only local TLS termination can rewrite handshake parameters. The certificate only needs to be installed once and remains valid long-term; you can uninstall it and revoke trust at any time.
