---
repo: "meowmana/coread"
name: "coread"
description: "Co-reading Room — a co-reading annotation system for AI and humans / Co-reading room with shared annotations between AI and humans"
originalDescription: "共读室 — AI与人类的共读批注系统 / Co-reading room with shared annotations between AI and humans"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/meowmana/coread"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [59, 40]
stars: 147
forks: 33
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-06-02T15:59:18Z"
lastCommitAt: "2026-12-21T11:01:37Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 94
undervaluedScore: 32
maintainers: ["meowmana", "mizunashitsukina"]
openGraphImageUrl: "https://opengraph.githubassets.com/addcc0719a625cb1e4a9e20d2196faad1cd71bff863a069075c557f6bcce4199/meowmana/coread"
---

# Co-reading Room coread

AI and humans read books together, with annotations written in the margins of the same book.

Import an EPUB, then highlight and annotate in the paginated reader. Your AI companion reads your highlights through MCP, and can also write marginal annotations and talk with you.

[English](#english) | Chinese

## Features

- **EPUB import** — automatically detects chapters and extracts images and cover
- **Unified coordinate pagination** — AI and humans share the same server-side pagination, so annotation page numbers, table-of-contents jumps, and reading progress all line up
- **Block-measured pagination** — paginates intelligently by content line count, breaks pages automatically at chapter boundaries, and avoids the awkward 'only a few characters per page' problem
- **Shared annotations** — human readers can highlight across pages, review original passages in the excerpt notebook, and convert highlights into annotations.
