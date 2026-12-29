---
repo: "wdunn001/pcbcraft"
name: "pcbcraft"
description: "PCBCraft — MCP-first Rust EDA"
readmeQualityOk: true
url: "https://github.com/wdunn001/pcbcraft"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 8
forks: 3
openIssues: 760
closedIssues: 290
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2026-11-09T18:00:27Z"
lastCommitAt: "2026-12-29T05:36:09Z"
lastReleaseAt: "2026-12-29T05:17:47Z"
status: "thriving"
tags: ["solo_builder", "under_pressure"]
healthScore: 83
undervaluedScore: 53
maintainers: ["wdunn001"]
openGraphImageUrl: "https://opengraph.githubassets.com/6aaef6f84715f395b63997c9e50394cd4821f06a7de0c91c6014506cca221d33/wdunn001/pcbcraft"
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

This is a working foundation: a schematic, assigned footprints, routing, vias,
pours, checks and fabrication output. What ships today is in
[docs/capabilities.md](https://github.com/wdunn001/pcbcraft/blob/HEAD/docs/capabilities.md). Command and MCP tool counts on
`main` are in [docs/getting-started.md](https://github.com/wdunn001/pcbcraft/blob/HEAD/docs/getting-started.md). It is not a
finished production suite. Open items live in [ROADMAP.md](https://github.com/wdunn001/pcbcraft/blob/HEAD/ROADMAP.md).
