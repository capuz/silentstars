---
repo: "kmoppel/pgweasel"
name: "pgweasel"
description: "Simple PostgreSQL log parser CLI"
readmeQualityOk: true
url: "https://github.com/kmoppel/pgweasel"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 29
forks: 4
openIssues: 5
closedIssues: 21
watchers: 2
contributors: 4
recentReleases: 2
createdAt: "2025-04-30T08:09:26Z"
lastCommitAt: "2026-12-29T13:40:39Z"
lastReleaseAt: "2026-12-27T21:32:40Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 88
undervaluedScore: 62
maintainers: ["kmoppel", "gintsgints", "kmoppel-copilot"]
openGraphImageUrl: "https://opengraph.githubassets.com/53d218d22614d8bb969d4836341c29abb17bbf555d50ce127e04863f94adacdf/kmoppel/pgweasel"
---

# pgweasel

A simple and fast CLI usage oriented PostgreSQL log parser, somewhat similar to [pgBadger](https://github.com/darold/pgbadger)
(the most popular PostgreSQL log parser out there).

pgweasel tries to:

* be an order of magnitude faster than pgBadger
* be way simpler - less flags, operating rather via commands and sub-commands
* focus on CLI interactions only - no html / json output
* be more container and cloud-friendly - no deps, a single binary
* require zero configuration - does its best to guess log_line_prefix and everything else it needs
* be more user-friendly - handles relative time inputs, subcommand aliases, focuses on Pareto needs

## Table of Contents

1. [Status](#status)
2. [Installation](#installation)
3. [Usage](#usage)
4. [Contributing](#contributing)
5. [License](#license)

## Status

This project is in BETA. Command / subcommands "API" might change.

macOS & Linux targets pass tests. Windows - needs testers.
