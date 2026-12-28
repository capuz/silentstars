---
repo: "sakuraqqq/doc2md"
name: "doc2md"
description: "An open-source document-to-Markdown tool: pure front-end, offline, zero data sent out"
originalDescription: "开源的文档转 Markdown 工具：纯前端、离线、零外发"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/sakuraqqq/doc2md"
language: "JavaScript"
languages: ["JavaScript", "HTML"]
languagePcts: [71, 24]
topics: ["docx", "markdown", "ocr", "offline-first", "pdf", "privacy-first", "pwa", "single-file", "xlsx", "doc-to-markdown"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2026-09-04T13:48:23Z"
lastCommitAt: "2026-12-28T12:14:51Z"
lastReleaseAt: "2026-12-12T13:22:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 52
maintainers: ["sakuraqqq"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc846a58368c1548c1d94964785a6d7cba3221e1982ae3e19a87df8e6514f10d/sakuraqqq/doc2md"
discussionCount: 1
---

# doc2md

Convert documents to Markdown in the browser or on Android. Conversion runs on the device by default, with no account required. You can preview, copy, and download results, and select multiple files at once.

[Open web version](https://sakuraqqq.github.io/doc2md/) · [Download releases](https://github.com/sakuraqqq/doc2md/releases) · [Development guide](https://github.com/sakuraqqq/doc2md/blob/HEAD/AGENTS.md)

## Supported formats

| Input | Conversion method and limitations |
|---|---|
| PDF | Extracts the text layer first. Scanned pages can use local OCR; complex multi-column layouts, tables, and formulas need proofreading. |
| DOCX | Converts headings, lists, tables, images, and some math formulas. For legacy binary `.doc` files, first save as `.docx`. |
| XLSX | Worksheets are output as Markdown tables. The first 5 worksheets are processed, up to 1000 rows per sheet; a notice is shown when truncated. Number formatting may differ from the original spreadsheet. |
