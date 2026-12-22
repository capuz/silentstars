---
repo: "mcanouil/quarto-mcanouil"
name: "quarto-mcanouil"
description: "A Quarto extension that provides brand theming and styling for documents (HTML, Typst) and presentations (Reveal.js)."
readmeQualityOk: true
url: "https://github.com/mcanouil/quarto-mcanouil"
homepage: "https://m.canouil.dev/quarto-mcanouil/"
language: "Lua"
languages: ["Lua"]
languagePcts: [82]
topics: ["brand-yml", "quarto", "quarto-extension", "experimental"]
stars: 24
forks: 1
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-08-14T08:39:12Z"
lastCommitAt: "2026-12-22T12:57:40Z"
lastReleaseAt: "2026-01-25T20:40:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 77
undervaluedScore: 52
maintainers: ["mcanouil", "mcanouil-dev[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1037865694/6ff281c2-f0ca-4f46-bc58-899b27244fc7"
fundingLinks: ["GITHUB:https://github.com/mcanouil"]
discussionCount: 0
---

# Mickaël Canouil's Brand Extension For Quarto

`mcanouil` gives Quarto three formats that share one look: `mcanouil-typst` for PDF, `mcanouil-html` and `mcanouil-revealjs`.
You pick one of four presets (`gold`, `mono`, `quarto` or `terminal`), and it sets the colours, fonts, style and corner motif of all three.
There are six document types: a compact or full report, an article, a memo, a letter, an invoice and a workshop session.
Accessibility comes first, with WCAG 2.2 AA in HTML and Reveal.js and PDF/UA-1 in every PDF.

Version 1.0 is a rewrite.
The options and components of the 0.x versions are gone, so a 0.x document needs new front matter.

## Installation

```bash
quarto add mcanouil/quarto-mcanouil@0.22.0
```

This installs the extension under the `_extensions` subdirectory.
If you're using version control, check in this directory.

The extension needs Quarto 1.12.4 or later.
Quarto checks the PDF tags with veraPDF, which you can install with `quarto install verapdf`.

## Usage

```yaml
format:
  mcanouil-typst: default
  mcanouil-html: default
  mcanouil-revealjs: default
extensions:
  mcanouil:
    preset: gold
    type: report
    layout: full
```
