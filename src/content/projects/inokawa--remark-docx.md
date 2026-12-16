---
repo: "inokawa/remark-docx"
name: "remark-docx"
description: "remark plugin to compile markdown to docx (Microsoft Word, Office Open XML)."
readmeQualityOk: true
url: "https://github.com/inokawa/remark-docx"
homepage: "https://inokawa.github.io/remark-docx/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["markdown", "remark", "unified", "mdast", "remark-plugin", "docx", "office", "word", "openxml", "latex"]
stars: 120
forks: 28
openIssues: 7
closedIssues: 31
watchers: 4
contributors: 9
recentReleases: 0
createdAt: "2022-01-08T09:31:03Z"
lastCommitAt: "2026-12-16T16:23:53Z"
lastReleaseAt: "2022-07-16T14:19:00Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "funded"]
healthScore: 96
undervaluedScore: 47
maintainers: ["inokawa", "dependabot[bot]", "rayw-lab"]
openGraphImageUrl: "https://opengraph.githubassets.com/34e7e5144847a74f016f1584f6d2222e95f412efbb613d652726f6a89389c6ae/inokawa/remark-docx"
fundingLinks: ["GITHUB:https://github.com/inokawa"]
---

# remark-docx

   

> [remark](https://github.com/remarkjs/remark) plugin to compile markdown to docx (Microsoft Word, Office Open XML).

- Uses [docx](https://github.com/dolanmiu/docx) for compilation, without the need for Microsoft Word, LibreOffice or pandoc.
- Works in any environment (e.g. browser, Node.js, CLI).
- Renders standard [CommonMark](https://commonmark.org/), styled with options or [HTML and CSS](https://docx.js.org/#/usage/html), and extensible with [plugins](#plugins).
- Has options for what a finished document needs, such as a [cover page](#cover-page), table of contents, page numbers, and layouts like columns and vertical writing.
- Takes care of easy-to-miss details of Word, such as list numbering, footnotes, anchor links, table and image sizes, and RTL layout.
