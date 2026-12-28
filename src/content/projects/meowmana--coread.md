---
repo: "meowmana/coread"
name: "coread"
description: "共读室 — a co-reading annotation system for AI and humans / Co-reading room with shared annotations between AI and humans"
originalDescription: "共读室 — AI与人类的共读批注系统 / Co-reading room with shared annotations between AI and humans"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/meowmana/coread"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [58, 41]
stars: 151
forks: 33
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-06-02T15:59:18Z"
lastCommitAt: "2026-12-28T12:13:08Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 94
undervaluedScore: 29
maintainers: ["meowmana", "mizunashitsukina"]
openGraphImageUrl: "https://opengraph.githubassets.com/76792cfea8773a54d75262ee26ab2db11ca678c0b80bdbd9765cc1ff585b4aed/meowmana/coread"
---

# 共读室 coread

AI and humans read together, with annotations written in the margins of the same book.

Import an EPUB, then highlight and annotate in the paginated reader. The AI companion reads your highlights through MCP, and can also write annotations in the margins and talk with you.

[English](#english) | Chinese

## Features

- **EPUB import** — automatically detects chapters and extracts images and cover
- **Unified coordinate pagination** — AI and humans share the same server-side pagination, so annotation page numbers, table-of-contents jumps, and reading progress all line up
- **Block-measured pagination** — paginates intelligently by content line count, with automatic page breaks at chapter boundaries, goodbye to “a few characters per page”
- **Shared annotations** — human readers can highlight across pages, review the original sentences in the excerpt notebook, and turn highlights into annotations.
