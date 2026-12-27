---
repo: "dkorunic/findlargedir"
name: "findlargedir"
description: "Fast Rust CLI to find \"black hole\" directories with millions of entries, without reading them"
readmeQualityOk: true
url: "https://github.com/dkorunic/findlargedir"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["command-line-tool", "filesystem", "linux", "system-administration", "unix", "find", "macos", "performance", "performance-analysis", "utility"]
stars: 67
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2022-09-20T12:56:50Z"
lastCommitAt: "2026-12-27T18:27:44Z"
lastReleaseAt: "2022-10-04T07:45:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 67
undervaluedScore: 25
maintainers: ["dkorunic"]
openGraphImageUrl: "https://opengraph.githubassets.com/375dd6066170229e1c442dd4f93ff0c65d657be655824cace173474f9b08a418/dkorunic/findlargedir"
---

# findlargedir

(Ferris the Detective by [Esther Arzola](https://www.redbubble.com/people/earzola/shop), original design by [Karen Rustad Tölva](https://www.rustacean.net))

## About

`findlargedir` is a tool written specifically to help **quickly** identify "black hole" directories on any filesystem — directories with an extremely large number of entries in a flat structure (100k+). When a directory contains **many entries** (files or subdirectories), listing its contents becomes progressively slower, degrading the performance of every process that needs to read it. Processes reading large directory inodes can freeze in **uninterruptible sleep** ("D" state) for extended periods. Depending on the filesystem, this may start becoming noticeable around 100k entries and can be a severe performance problem at 1M+ entries.
