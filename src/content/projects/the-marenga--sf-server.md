---
repo: "the-marenga/sf-server"
name: "sf-server"
description: "A Shakes & Fidget server in the very early stages of developement"
readmeQualityOk: true
url: "https://github.com/the-marenga/sf-server"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["shakes-and-fidget"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 9
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2024-02-25T05:18:28Z"
lastCommitAt: "2026-12-29T17:05:11Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 53
maintainers: ["the-marenga"]
openGraphImageUrl: "https://opengraph.githubassets.com/e6549858d648dce68af5cc1f68fda0aaf8cb6effcf7ad42adfed89bee725cb81/the-marenga/sf-server"
---

# SF-Server (local Shakes & Fidget server)

A clean-room local server for the official Shakes & Fidget web client (client build `32.700`, protocol `2026`). It targets localhost single-user operation with SQLite and only the working core feature set.

## Layout

```text
crates/
  sf-protocol/         wire encoding + macros + crypto + protocol constants
  sf-protocol-macros/  #[derive(WireShape)] / #[derive(WireSection)]
  sf-data/             static catalog values (XP table, portrait parsing, validation)
  sf-domain/           entities, errors, pure rules
  sf-store/            SQLite schema + migrations + repositories
  sf-server/           axum routes, auth/session, commands, poll, webclient
fixtures/client-32.700 official response captures used by contract tests
scripts/               dev cert + fixture extraction + headless smoke test
docs/                  architecture and protocol section notes
```

## Setup

Prerequisites: Rust (edition 2024 toolchain), `mkcert`, and Google Chrome for the browser smoke test.
