---
repo: "stella/folio"
name: "folio"
description: "Edit real .docx in the browser or on a server: paginated React/Vue/Nuxt editor, tracked changes and comments, native redlines, and agent + MCP tools, on one typed OOXML engine."
readmeQualityOk: true
url: "https://github.com/stella/folio"
homepage: "https://stll.app/product/editor"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["docx", "ms-word", "ms-word-docx-file", "rich-text-editor"]
stars: 43
forks: 15
openIssues: 16
closedIssues: 846
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2026-06-30T07:02:25Z"
lastCommitAt: "2026-12-29T16:47:01Z"
lastReleaseAt: "2026-07-06T16:05:01Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 100
undervaluedScore: 44
maintainers: ["jan-kubica", "stella-provenance-updater[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/40da3cd65bf10b76ba78e5af4e513e45841d23852267d282b0d0abe48aa0bfb4/stella/folio"
---

English &middot; <a href="./README.zh-CN.md">简体中文</a> &middot; <a href="./README.pt-BR.md">Português (Brasil)</a>

# folio

Folio is an embeddable Word-document editor for web applications. Pass it a
`.docx` as a `File`, `Blob`, `ArrayBuffer`, or `Uint8Array`; it renders editable,
paginated content in the browser and returns a `.docx` when the user saves.

Use the React, Vue, or Nuxt editor in an application, or use `folio-core`
directly for parsing, editing, layout, and document review without a UI.

## Install

```sh
bun add @stll/folio-react react react-dom use-intl
```

`@stll/folio-core` is installed with the React editor.
