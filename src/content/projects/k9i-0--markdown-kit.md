---
repo: "K9i-0/markdown_kit"
name: "markdown_kit"
description: "Markdown for AI chat in Flutter. Holds half-written syntax while a reply streams, and keeps text selection across blocks while the list scrolls."
readmeQualityOk: true
url: "https://github.com/K9i-0/markdown_kit"
homepage: "https://k9i-0.github.io/markdown_kit/"
language: "Dart"
languages: ["Dart"]
languagePcts: [96]
topics: ["dart", "flutter", "markdown"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-11-27T13:10:00Z"
lastCommitAt: "2026-12-28T14:29:35Z"
lastReleaseAt: "2026-12-12T03:46:48Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 54
maintainers: ["K9i-0", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8118ff6dc5820afea8cb708ec0cd049bc4e59640065027af4459e27f022a8b89/K9i-0/markdown_kit"
---

# markdown_kit

English | [简体中文](https://github.com/K9i-0/markdown_kit/blob/main/README.zh-CN.md)

Markdown for AI chat in Flutter: streaming-safe parsing, block-level reuse, and
text selection across blocks that survives lazy-list scrolling.

## Why `markdown_kit`?

Most Markdown widgets are built for finished documents. AI chat streams token
by token inside a scrolling list — and that is where they hurt:

- **Streaming without flicker** — Finished blocks are parsed and built once.
  Unclosed bold, links, inline code, tables and fences are held back until they
  are complete.
- **Selection that survives** — Anchored in the document model rather than
  widgets, so highlights stay intact across lazy-list scrolling, rebuilds and
  incoming tokens.
- **Touch-friendly handles** — Opaque 44pt hit targets prevent accidental list
  scrolling or back swipes, and dragging near an edge auto-scrolls the list.
- **Clean copy** — Copies clean text without bullet glyphs or code-block
  headers, or **Copy as Markdown** when you want the structure back.
