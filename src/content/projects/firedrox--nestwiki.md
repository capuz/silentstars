---
repo: "FireDroX/nestwiki"
name: "nestwiki"
description: "Plateforme de wiki collaboratif auto-hébergée. Les utilisateurs créent des pages organisées en arborescence, chaque édition est versionnée, les médias sont stockés sur Minio, et le tout peut être automatisé via MCP."
readmeQualityOk: true
url: "https://github.com/FireDroX/nestwiki"
homepage: "https://wiki.addrien.fr"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 6
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-08-29T11:33:55Z"
lastCommitAt: "2026-12-05T12:25:57Z"
lastReleaseAt: "2026-12-05T12:29:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 98
undervaluedScore: 66
maintainers: ["FireDroX"]
openGraphImageUrl: "https://opengraph.githubassets.com/862530f9fd6bdcd353bb24fba504b58b677e4ea957854045a9f939066ee98f06/FireDroX/nestwiki"
fundingLinks: ["KO_FI:https://ko-fi.com/addrien"]
---

A self-hosted, collaborative wiki for teams — page tree, full version history, granular permissions, and an MCP server so AI assistants can read and write your knowledge base.

## Features

- **Page tree** — nest pages as deep as you need, move them around, address every page by its full path (`/pages/docs/guides/install`).
- **Markdown editor with live preview** — GFM tables, syntax-highlighted code, LaTeX math, Mermaid diagrams, GitHub-style callouts, heading anchors with an automatic table of contents, and sanitized raw HTML with page-scoped `<style>` for richer layouts.
- **Append-only version history** — every save is a new version; compare any two versions and restore an old one without losing anything.
- **Real-time collaboration** — live updates of the page tree and comments, plus automatic merging when two people edit the same page.
- **Permissions that scale** — `admin` / `member` roles, groups, global permissions (`user.manage`, `media.upload`…) and per-page access rules that can cover a whole subtree, with exclusions. Pages are public or private.
- **Search** — full-text search across titles and content, filtered by what each reader is allowed to see.
