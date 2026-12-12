---
repo: "xwysyy/xwysyy-typst"
name: "xwysyy-typst"
description: "xwysyy's Typst templates and examples repository"
readmeQualityOk: true
url: "https://github.com/xwysyy/xwysyy-typst"
language: "Python"
languages: ["Python", "Typst"]
languagePcts: [67, 33]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-09T16:42:20Z"
lastCommitAt: "2026-12-12T21:31:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 71
undervaluedScore: 46
maintainers: ["xwysyy", "kmsgk0"]
openGraphImageUrl: "https://opengraph.githubassets.com/ee6970a5c8e45fb338dc809e42c200f191c242ac32ed728f48cef865c4e33250/xwysyy/xwysyy-typst"
---

Academic presentation templates built on [touying](https://github.com/touying-typ/touying). The package covers slide decks, handouts, speaker notes, and pdfpc metadata. The visual theme is derived from [Carlos-Mero/may](https://github.com/Carlos-Mero/may) under MIT.

## Features

- Universe template support: `typst init @preview/xwysyy:0.5.0` creates a ready-to-compile deck.
- Six built-in themes: `sky`, `sunset`, `forest`, `midnight`, `violet`, and `graphite`.
- Custom theme dictionaries can be passed directly to `theme`, so users can customize colors without forking the package.
- `xwysyy-pre` takes `font`, `code-font`, and `lang`, plus `heading-font` for the header title.
- Touying handout mode, `#speaker-note`, and pdfpc export are documented with tagged source examples.
- Eight semantic layout components (`duo-slide`, `grid-slide`, `figure-slide`, `stat-slide`, ...) measure every block at compile time, distribute space fill-first, and export layout telemetry without hand-written `#v()` spacing.

## Preview

Rendered previews are generated from the [tagged source examples](https://github.com/xwysyy/xwysyy-typst/tree/v0.5.0/examples).
