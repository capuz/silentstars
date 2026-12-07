---
repo: "graiz/KittyBrowser"
name: "KittyBrowser"
description: "A real web browser in a terminal pane: headless Chrome drawn with the kitty graphics protocol, built to work beside coding agents"
readmeQualityOk: true
url: "https://github.com/graiz/KittyBrowser"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["browser", "chrome", "coding-agents", "kitty-graphics-protocol", "mcp", "rust", "terminal"]
stars: 63
forks: 7
openIssues: 2
closedIssues: 3
watchers: 0
contributors: 5
recentReleases: 2
createdAt: "2026-11-13T01:20:32Z"
lastCommitAt: "2026-12-07T12:32:15Z"
lastReleaseAt: "2026-11-25T05:59:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 35
maintainers: ["graiz", "dependabot[bot]", "abhishekmmgn"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc9bd56c891cd6682e8cae8bc77b342162526fef2375730103e5508f00565714/graiz/KittyBrowser"
---

# KittyBrowser (`kb`)

A real web browser in a terminal pane. kb drives headless Chrome and draws
each page as pixels with the
[kitty graphics protocol](https://sw.kovidgoyal.net/kitty/graphics-protocol/),
or with sixel where the terminal has that instead, so you see the actual
layout, fonts and images, not a text approximation, and you can click,
scroll, type, find, zoom and copy in it.

It is built for working beside a coding agent. The agent opens kb in the pane
next to its own, and you both look at the same page while it loads your dev
server, checks for console errors, clicks through a flow, tries a phone
width, or reads documentation, all through `kb ctl`.

```sh
kb http://localhost:3000        # open a page in this pane
kb ctl check                    # from another pane: is the page healthy?
kb skill install                # teach Claude Code (or any agent with skills) to use it
```
