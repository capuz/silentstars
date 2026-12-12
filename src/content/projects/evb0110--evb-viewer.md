---
repo: "evb0110/evb-viewer"
name: "evb-viewer"
description: "Scanned-document workbench that AI agents can operate: clean, OCR, annotate PDF and DjVu, with a local MCP server. macOS, Windows, Linux, Web."
readmeQualityOk: true
url: "https://github.com/evb0110/evb-viewer"
homepage: "https://evb-viewer.com"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [61, 20]
topics: ["djvu", "electron", "nuxt", "pdf", "pdf-converter", "ai-assistant", "claude", "codex", "desktop-app", "document-processing"]
stars: 5
forks: 3
openIssues: 1
closedIssues: 1190
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-01-03T10:08:17Z"
lastCommitAt: "2026-12-12T18:47:10Z"
lastReleaseAt: "2026-02-15T07:37:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 87
maintainers: ["evb0110"]
openGraphImageUrl: "https://opengraph.githubassets.com/549f23f6518469c1983888b0614ac60e37e3cac68c8e8175c54b90cfd01e8de6/evb0110/evb-viewer"
discussionCount: 0
---

# EVB Viewer

EVB Viewer turns raw scans and DjVu files into clean, searchable, annotatable
PDFs: native scan cleanup, Tesseract OCR in 36 languages and for early printed
books, annotation, and export. It runs offline on macOS, Windows, and Linux, and
the same workspace
runs in a browser tab with nothing to install. It is free and the source is
MIT.

The document is also an AI workspace. An optional assistant, off by default,
can operate the open document for you, and the app runs a local MCP server so
Claude Code, Cursor, or any other MCP client can drive it too.

## Try it without installing

[web.evb-viewer.com](https://web.evb-viewer.com) runs the same workspace in a
browser tab, with no account and no install. Open a local PDF, DjVu file, or
image and you can read it, search it, annotate it, reorder, rotate, crop and
extract pages, and export the result. The document is opened by the page itself
and never uploaded, and the page operations run the same Rust code as the
desktop app, compiled to WebAssembly.
