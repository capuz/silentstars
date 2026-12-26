---
repo: "wdunn001/pcbcraft"
name: "pcbcraft"
description: "PCBCraft — MCP-first Rust EDA"
readmeQualityOk: true
url: "https://github.com/wdunn001/pcbcraft"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 8
forks: 3
openIssues: 588
closedIssues: 171
watchers: 2
contributors: 2
recentReleases: 2
createdAt: "2026-11-09T18:00:27Z"
lastCommitAt: "2026-12-26T23:44:07Z"
lastReleaseAt: "2026-12-26T23:02:30Z"
status: "thriving"
tags: ["solo_builder", "under_pressure"]
healthScore: 78
undervaluedScore: 49
maintainers: ["wdunn001"]
openGraphImageUrl: "https://opengraph.githubassets.com/bdfb14437666a7ba758b4be1c82880580b4c7c45e17767b7b87049f720a316ba/wdunn001/pcbcraft"
---

# PCBCraft

One native window for schematic, board layout, libraries and checks. Every edit
goes through a typed engine command. The desktop, the CLI and MCP call the same
commands.

## Why PCBCraft

PCBCraft is built from scratch around one engine. Every edit is a typed
command. The desktop app, the CLI and any automation call the same commands.
It runs as a native app, in a browser tab or as a headless service. The
toolchain is modern Rust with no legacy C codebase to maintain. The goal is a
complete EDA workflow in one window.

MIT OR Apache-2.0. UI toolkit: pinned `craft-ui` from `wdunn001/craft-libs`.

This is a working foundation: a schematic, assigned footprints, basic routing,
checks, and fabrication output. It is not a finished production suite. Open
items live in [ROADMAP.md](https://github.com/wdunn001/pcbcraft/blob/HEAD/ROADMAP.md).

**Start here:** [docs/getting-started.md](https://github.com/wdunn001/pcbcraft/blob/HEAD/docs/getting-started.md)

## Run

Rust 1.95 or newer. On Ubuntu, install window libraries first:
