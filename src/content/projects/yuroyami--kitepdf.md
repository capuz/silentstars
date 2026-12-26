---
repo: "yuroyami/KitePDF"
name: "KitePDF"
description: "100% Kotlin/Native engine for PDF EPUB2/3 CBZ XPS SVG (read, write, edit, create, render) with experimental Javascript support. Full KMP with a pure Compose/Skiko renderer and native view renderer (Android, iOS, Web Wasm/JS, JVM Desktop). No expect/actuals. No WebViews. Highly customizable & feature-rich (advanced navigation, text selection...etc)"
readmeQualityOk: true
url: "https://github.com/yuroyami/KitePDF"
homepage: "https://yuroyami.github.io/KitePDF/"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [95]
topics: ["compose-multiplatform", "klib", "kotlin", "kotlin-multiplatform", "library", "pdf", "pdf-viewer", "ebook-reader", "epub", "epub-reader"]
stars: 61
forks: 6
openIssues: 26
closedIssues: 1411
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2026-05-19T01:41:26Z"
lastCommitAt: "2026-12-26T23:47:22Z"
lastReleaseAt: "2026-08-29T17:26:33Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 42
maintainers: ["claude", "yuroyami"]
openGraphImageUrl: "https://opengraph.githubassets.com/2b1ff3fb9044a9a33e1c4bab0912b0a4893b67b366708edcc17b563cd353a1ee/yuroyami/KitePDF"
discussionCount: 0
---

A pure-Kotlin document engine for Kotlin Multiplatform.<br>
  Read, create, edit and render PDF files, EPUB 2 and 3 books, CBZ comics, SVG images, and XPS or OpenXPS documents.<br>
  Save a document of one format as another. All of it works from <code>commonMain</code>.

  PDF forms, EPUB books and SVG images run their own JavaScript. The audio and video of a book play too.

  without them. Its author directed and reviewed all of the work.</sub>

## Why KitePDF

KitePDF is a single engine written in Kotlin from the parser up. Its parser, layout and text engine are the same common Kotlin on Android, iOS, the desktop JVM, macOS, Linux, Windows and the web, with no platform PDF engine or web view. The pixels depend on the canvas a page draws on, as [How the renderers draw](https://yuroyami.github.io/KitePDF/rendering/#how-the-renderers-draw) explains, and three optional artifacts load native code: `kitepdf-javascript` (QuickJS), `kitepdf-skia-renderer` (Skiko) and `kitepdf-media` (FFmpeg).

That means the logic lives in `commonMain` instead of being handed off to a different engine on each platform through expect/actual, which in many cases leads to inconsistent behavior.
