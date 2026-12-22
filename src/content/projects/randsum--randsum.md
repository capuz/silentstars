---
repo: "RANDSUM/randsum"
name: "randsum"
description: "Zero-dependency TypeScript dice engine, with game rules, Web Components, an API and an open notation spec"
readmeQualityOk: true
url: "https://github.com/RANDSUM/randsum"
homepage: "https://randsum.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [80]
topics: ["dice-roller", "dice-rolling", "typescript-library", "dice", "dice-notation", "discord-bot", "dnd", "mcp", "ttrpg", "web-components"]
stars: 13
forks: 1
openIssues: 16
closedIssues: 103
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2018-03-07T04:09:21Z"
lastCommitAt: "2026-12-22T12:58:04Z"
lastReleaseAt: "2022-07-25T13:38:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded"]
healthScore: 96
undervaluedScore: 73
maintainers: ["alxjrvs", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4364f19f3b80f0d1ab49f412b01b48b356c2d21417b168e5311e73acb310e32e/RANDSUM/randsum"
fundingLinks: ["KO_FI:https://ko-fi.com/C3Z82382ZC"]
---

[Docs](https://randsum.dev) · [Notation spec](https://notation.randsum.dev/) · [Roller app](https://app.randsum.dev/) · [Releases](https://github.com/RANDSUM/randsum/releases)

Built on **[the Butter Stack](https://alxjrvs.github.io/butter/)** — Bun · Unified workspace · TypeScript · TanStack · Edge-deployed · React.

## Monorepo structure

This repository contains multiple packages and applications for dice rolling and tabletop RPG mechanics:

### Core packages (published to npm)

- **[@randsum/roller](https://github.com/RANDSUM/randsum/blob/HEAD/packages/roller)** - Zero-dependency dice rolling engine with built-in notation parsing and validation
- **[@randsum/games](https://github.com/RANDSUM/randsum/blob/HEAD/packages/games)** - TTRPG game packages with subpath exports per system:
  - `@randsum/games/blades` - Blades in the Dark
  - `@randsum/games/daggerheart` - Daggerheart
  - `@randsum/games/fate` - Fate Core
  - `@randsum/games/fifth` - D&D 5th Edition
  - `@randsum/games/pbta` - Powered by the Apocalypse
  - `@randsum/games/root-rpg` - Root RPG
  - `@randsum/games/salvageunion` - Salvage Union
