---
repo: "nathanmartins/mtg-mcp"
name: "mtg-mcp"
description: "A Model Context Protocol (MCP) server for Magic: The Gathering Commander format, providing comprehensive card information, rulings, pricing, and deck validation tools."
readmeQualityOk: true
url: "https://github.com/nathanmartins/mtg-mcp"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["golang", "mcp", "mcp-server", "mtg", "mtg-cards"]
stars: 29
forks: 11
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2025-11-22T17:05:27Z"
lastCommitAt: "2026-12-18T09:58:18Z"
lastReleaseAt: "2026-07-14T20:53:41Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 64
maintainers: ["nathanmartins", "farmio", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/95b2feec7c733ecb547235df31b5edd6e06b518ec27bc6302461541634e3e08d/nathanmartins/mtg-mcp"
---

# MTG Commander MCP Server

A Model Context Protocol (MCP) server for Magic: The Gathering Commander format, providing comprehensive card
information, rulings, pricing, deck validation tools, and multi-platform deck importing.

## Features

### Tools (AI-Callable Functions)

#### Formats

These tools take an optional `format`. It defaults to `commander`; any other format must be one the data source supports.
A different value is rejected with the list of accepted ones.

| Tool | Accepted formats |
| ---- | ---------------- |
| `check_commander_legality`, `get_banned_list` | All known formats (Scryfall) |
| `search_combos` | `standard`, `pioneer`, `modern`, `legacy`, `vintage`, `pauper`, `commander`, `predh`, `oathbreaker`, `brawl`, `alchemy`, `premodern` |
| `search_archidekt_decks` | All known formats except `oldschool` |

Known formats: `standard`, `pioneer`, `modern`, `legacy`, `vintage`, `pauper`, `commander`, `paupercommander`, `duel`,
`predh`, `oathbreaker`, `tlr` (Tiny Leaders), `brawl`, `standardbrawl`, `historic`, `timeless`, `alchemy`, `gladiator`,
`premodern`, `oldschool`, `penny` and `future`.
