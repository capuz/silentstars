---
repo: "suenot/profitmaker"
name: "profitmaker"
description: "Open source, customized, extendable trading platform that supports 100+ crypto exchanges."
readmeQualityOk: true
url: "https://github.com/suenot/profitmaker"
homepage: "https://profitmaker.cc"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["trading", "stock-data", "stock", "dashboard", "bot", "terminal", "trade", "cryptocurrency", "bitcoin", "binance"]
stars: 372
forks: 95
openIssues: 57
closedIssues: 33
watchers: 16
contributors: 9
recentReleases: 0
createdAt: "2018-09-24T20:59:38Z"
lastCommitAt: "2026-12-15T17:02:59Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 74
undervaluedScore: 34
maintainers: ["suenot", "angelina-martynova"]
openGraphImageUrl: "https://opengraph.githubassets.com/a628cbe270373d9ff39b9157f34e85cf45b293777287d42c656d3a2d97c57abb/suenot/profitmaker"
fundingLinks: ["PATREON:https://patreon.com/profitmaker", "OPEN_COLLECTIVE:https://opencollective.com/profitmaker"]
---

# Profitmaker v3 -- Open Source Crypto Trading Terminal

Modular, widget-based trading terminal with support for **100+ crypto exchanges** via [CCXT](https://github.com/ccxt/ccxt). All user state is managed through a REST API backed by PostgreSQL -- every dashboard, widget, group, and setting is persisted per-user.

**[Launch Terminal](https://terminal.marketmaker.cc)** | **[Docs](https://www.profitmaker.cc/docs/)** | **[Discord](https://discord.gg/2PtuMAg)** | **[Telegram](https://t.me/suenot)**

> The hosted terminal runs at **[terminal.marketmaker.cc](https://terminal.marketmaker.cc)** (single sign-on via `auth.marketmaker.cc`). Self-host it anywhere with the steps below.

---

## API-First Architecture

Profitmaker is an **API-managed project**. All functionality is exposed through a REST/WebSocket API on the backend, backed by **PostgreSQL** for persistent storage. This design enables:
