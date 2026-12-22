---
repo: "mcanouil/quarto-atelier"
name: "quarto-atelier"
description: "An accessible, brand-driven documentation-website project type for Quarto, with WCAG AA colours, a workshop mode, and HTML, Typst and Reveal.js output."
readmeQualityOk: true
url: "https://github.com/mcanouil/quarto-atelier"
homepage: "https://m.canouil.dev/quarto-atelier/"
language: "Lua"
languages: ["Lua"]
languagePcts: [84]
topics: ["quarto", "quarto-extension", "quarto-metadata", "accessibility", "website", "experimental", "quarto-project"]
stars: 11
forks: 1
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-07-23T18:14:09Z"
lastCommitAt: "2026-12-22T08:53:40Z"
lastReleaseAt: "2026-07-31T17:57:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 80
undervaluedScore: 39
maintainers: ["mcanouil", "mcanouil-dev[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1310241132/eba3e5b5-cf06-43bd-9c7c-bca3efba16c5"
fundingLinks: ["GITHUB:https://github.com/mcanouil"]
discussionCount: 0
---

# Atelier Extension for Quarto

`atelier` is an accessible, brand-driven documentation-website project type for Quarto.
It gives you HTML, Typst and Reveal.js output with WCAG AA colours, and a workshop mode for courses.

It derives the navbar, the page footer and a docked sidebar from one `_brand.yml`, in both colour schemes, and ships the accessibility scripts and social metadata a documentation site needs.
The PDF and the slide deck share the same brand, preset and title block as the site.

The workshop blocks, the author block, the closing and the CRediT table work in both modes.
Workshop mode changes the wording, the page duration and the course chrome of a site.

## Installation

Atelier needs Quarto 1.12.4 or later.
Older releases drop the project's `extensions` options from any page that sets `extensions` in its own front matter, which breaks workshop mode.
They also draw the announcement dismiss control so that the keyboard cannot reach it.

```bash
quarto add mcanouil/quarto-atelier@0.19.0
```

This will install the extension under the `_extensions` subdirectory.
If you're using version control, you will want to check in this directory.
