---
repo: "pirafrank/what-size.yazi"
name: "what-size.yazi"
description: "A plugin for yazi to calculate the size of current selection or current working directory"
readmeQualityOk: true
url: "https://github.com/pirafrank/what-size.yazi"
homepage: "https://fpira.com"
language: "Shell"
languages: ["Shell", "Lua"]
languagePcts: [58, 37]
topics: ["cli", "lua", "tui", "yazi", "yazi-plugin"]
stars: 68
forks: 9
openIssues: 2
closedIssues: 19
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2024-08-03T19:04:25Z"
lastCommitAt: "2026-12-17T10:25:28Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 73
undervaluedScore: 30
maintainers: ["pirafrank", "gnome-wizard", "MBA380"]
openGraphImageUrl: "https://opengraph.githubassets.com/891a4d115b9b35cbfb0d4b447ca0fcb64fbeafce737aa19c39fe90cc6fb6720b/pirafrank/what-size.yazi"
fundingLinks: ["GITHUB:https://github.com/pirafrank", "KO_FI:https://ko-fi.com/pirafrank", "BUY_ME_A_COFFEE:https://buymeacoffee.com/pirafrank"]
---

# what-size.yazi

A plugin for [yazi](https://github.com/sxyazi/yazi) to calculate the size of the current selection or the current working directory (if no selection is made).

## Compatibility

what-size supports Yazi on Linux, macOS, and Windows.

### OS

- Linux since first commit
- macOS since commit `42c6a0e` ([link](https://github.com/pirafrank/what-size.yazi/commit/42c6a0efb7245badb16781da5380be1a1705f3f2))
- Windows since commit `4a56ead` ([link](https://github.com/pirafrank/what-size.yazi/commit/4a56ead2a84c5969791fb17416e0b451ab906c5d))

### Yazi

In an effort to make things easy, I keep `compatibility/yazi-x.y.z` branches with each pointing to the most up-to-date commit compatible with yazi release `x.y.z`. Full table below.

|Yazi releases|what-size branch name|
|---|---|
|*[latest stable](https://github.com/sxyazi/yazi/releases/latest)*|`main`|
|`25.5.28`-`26.5.6`|`compatibility/yazi-25.5.28`|
|`25.x`-`25.4.8`|`compatibility/yazi-25.4.8`|
|`0.4.x`|`compatibility/yazi-0.4.x`|
|`0.3.x`|`compatibility/yazi-0.3.x`|

Please notice that `nightly` releses may work but are not explicitly supported.
