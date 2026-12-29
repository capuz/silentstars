---
repo: "ThinkR-open/mordew"
name: "mordew"
description: "Build, test and ship MCP servers as R packages"
readmeQualityOk: true
url: "https://github.com/ThinkR-open/mordew"
homepage: "https://thinkr-open.github.io/mordew/"
language: "R"
languages: ["R"]
languagePcts: [98]
stars: 8
forks: 0
openIssues: 1
closedIssues: 221
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-11-25T17:50:43Z"
lastCommitAt: "2026-12-29T11:24:27Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 56
maintainers: ["ColinFay"]
openGraphImageUrl: "https://opengraph.githubassets.com/c0d4ae6b2f5fde866e9c1bbd47bcc641eb15d6bb602cbef6a009e3fbab22f4a2/ThinkR-open/mordew"
---

# `{mordew}` <img src="https://raw.githubusercontent.com/ThinkR-open/mordew/HEAD/man/figures/logo.png" align="right" height="139" alt="" />

> Build, test and ship MCP servers as R packages.

**Status: proof of concept**, not yet released. The
[documentation](https://thinkr-open.github.io/mordew/) describes what the package does today; the
[roadmap](#roadmap-and-task-list) lists what is planned.

## Installation

`{mordew}` is not on CRAN: install it from GitHub.

```r
pak::pak(
  "ThinkR-open/mordew"
)
```

## The idea in one paragraph

`{mordew}` does for MCP servers what golem does for Shiny apps: **an MCP server
is an R package**. Each tool is an R function of the package, documented with
roxygen and tested with testthat. `{mordew}` scaffolds the package, turns the
roxygen documentation into an MCP tool registry, serves that registry to
any MCP client (Claude Code, Claude Desktop, Codex, Copilot…), and provides
the testing, security and deployment conventions needed to run all this in
production. `{mordew}` does not ship a chat: a chat is a separate product,
which talks to a `{mordew}` server through MCP like any other client.
