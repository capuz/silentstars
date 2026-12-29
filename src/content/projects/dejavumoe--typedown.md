---
repo: "DejavuMoe/TypeDown"
name: "TypeDown"
description: "A native, zero-WebView cross-platform Markdown editor built for calm writing (macOS · Windows · Linux)."
readmeQualityOk: true
url: "https://github.com/DejavuMoe/TypeDown"
homepage: "https://typedown.wz.io"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["cross-platform", "latex", "markdown", "markdown-editor", "mermaid", "native-app", "nsh", "typescript", "writing", "wysiwyg"]
stars: 123
forks: 10
openIssues: 28
closedIssues: 134
watchers: 0
contributors: 12
recentReleases: 10
createdAt: "2026-12-19T11:37:15Z"
lastCommitAt: "2026-12-29T05:32:25Z"
lastReleaseAt: "2026-12-24T13:08:30Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 95
undervaluedScore: 37
maintainers: ["DejavuMoe", "xingcanlee", "catouse"]
openGraphImageUrl: "https://opengraph.githubassets.com/2f5f2a73bf40a2e274877ee7338de1c5134da9751001d8b2df6a4edf4fa4ebbd/DejavuMoe/TypeDown"
---

## Why TypeDown

- **Pure native.** Windows, macOS and Linux draw the editor with system controls. No WebView, no DOM, no browser engine, no local server.
- **Small.** The Windows `TypeDown.exe` is 31.6 MB (30.2 MiB); the portable ZIP is 13.3 MB.
- **Fast where typing happens.** Typing in a 100,000-word document (554,111 UTF-16 units) takes 0.178 ms at P50 (0.176 ms median of 9 runs in v0.2.0). Ordinary keystrokes never rebuild the session, never round-trip the whole file and never touch the disk.
- **True live WYSIWYG.** Headings, lists, tables, tasks, math, diagrams and footnotes are laid out as you write. Press `Ctrl+/` (`⌘/`) to switch between the document and its Markdown source and keep typing where you left off.
- **Lossless Markdown.** What you did not edit is written back byte for byte: BOM, line endings, trailing whitespace, fences, lists, tables and standalone template shortcodes (`{{< ... >}}` / `{{% ... %}}`). Syntax it cannot parse losslessly stays as editable source.
- **Private by default.** No account, telemetry, cloud sync or online fonts.
