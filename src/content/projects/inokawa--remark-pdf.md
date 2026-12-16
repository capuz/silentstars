---
repo: "inokawa/remark-pdf"
name: "remark-pdf"
description: "remark plugin to compile markdown to PDF."
readmeQualityOk: true
url: "https://github.com/inokawa/remark-pdf"
homepage: "https://inokawa.github.io/remark-pdf/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["markdown", "remark", "unified", "mdast", "remark-plugin", "pdf", "pandoc"]
stars: 45
forks: 8
openIssues: 4
closedIssues: 20
watchers: 4
contributors: 5
recentReleases: 0
createdAt: "2022-01-09T06:16:22Z"
lastCommitAt: "2026-12-16T02:09:42Z"
lastReleaseAt: "2022-12-24T10:53:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 96
undervaluedScore: 57
maintainers: ["inokawa", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/84dc984d55bc3b4d79b857d54ef0eae4d7a717cbf19b02b2226d5894dc710daf/inokawa/remark-pdf"
fundingLinks: ["GITHUB:https://github.com/inokawa"]
---

# remark-pdf

   

> [remark](https://github.com/remarkjs/remark) plugin to compile markdown to PDF.

- Uses [pdfkit](https://github.com/foliojs/pdfkit) for compilation, to avoid issues with puppeteer or headless chromium.
- Works in any environment (e.g. browser, Node.js, CLI).
- Generates [accessible PDFs](#accessibility): Tagged PDF that screen readers can read, with bookmarks from headings, and optionally PDF/UA and PDF/A.
- Supports configuration of page layout, fonts and styles, and optionally adds a TOC and page numbers.
- Has its own [plugin system](#plugins). You can fully customize markdown to PDF transformation.
