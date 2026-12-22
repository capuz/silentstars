---
repo: "bitcoinaustria/kassiber"
name: "kassiber"
description: "Self-custody for your financial records. Local-first Bitcoin portfolio, tax and source-of-funds reports. Watch-only, offline-capable and without the honeypot."
readmeQualityOk: true
url: "https://github.com/bitcoinaustria/kassiber"
homepage: "https://kassiber.app"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["ai", "bitcoin", "bookkeeping", "selfhosted", "rust"]
stars: 16
forks: 0
openIssues: 45
closedIssues: 98
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-04-16T11:43:07Z"
lastCommitAt: "2026-12-22T20:10:21Z"
lastReleaseAt: "2026-05-11T05:50:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 52
maintainers: ["tobomobo"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1212447098/232af441-e0f1-417a-9603-fd8b88adbe0f"
discussionCount: 0
---

Local-first Bitcoin accounting for individuals, businesses, and associations.
Kassiber imports or syncs wallet transactions, supports review of transfers and
missing evidence, and produces portfolio, tax, and source-of-funds reports.
It has a native desktop app and a CLI, peers backed by the same Rust core: one
`kassiber` binary serves the command line, the desktop daemon and the MCP
server. The desktop app is written in Rust with the
[Rune](https://github.com/anomalyco/rune) UI framework
([`crates/kassiber-desktop`](https://github.com/bitcoinaustria/kassiber/blob/HEAD/crates/kassiber-desktop/README.md)).

**Alpha:** expect breaking changes and incorrect accounting or tax output.
Do not use Kassiber as the sole basis for filings or financial decisions.
