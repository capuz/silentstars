---
repo: "waldyrious/rst-playground"
name: "rst-playground"
description: "Browser-based reStructuredText playground, built on Pyodide and docutils."
readmeQualityOk: true
url: "https://github.com/waldyrious/rst-playground"
homepage: "https://waldyrious.github.io/rst-playground"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [63]
topics: ["docutils", "playground", "pyodide", "restructuredtext", "rst", "converter", "rst2html"]
stars: 11
forks: 4
openIssues: 7
closedIssues: 21
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2022-12-11T01:37:43Z"
lastCommitAt: "2026-12-27T10:38:34Z"
lastReleaseAt: "2025-12-01T23:53:33Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "funded"]
healthScore: 82
undervaluedScore: 73
maintainers: ["waldyrious", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c0287aa1a88ba085dff200657303801c9cd922a6540a0137023b18de1267cf59/waldyrious/rst-playground"
fundingLinks: ["GITHUB:https://github.com/waldyrious", "LIBERAPAY:https://liberapay.com/waldyrious", "CUSTOM:https://paypal.me/waldyrious"]
---

# rst-playground

This is an interactive [reStructuredText](https://docutils.sourceforge.io/rst.html) renderer
working entirely in the browser, allowing anyone to try out the rST syntax and see how it renders,
without needing to set up a server or install any software.

Try it out at <https://waldyrious.github.io/rst-playground>.

| Screenshot                                      |
| ----------------------------------------------- |
|  |

## How it works

The tool is a simple HTML page with a `<textarea>` and an `<iframe>` element side-by-side.
It uses [Pyodide](https://pyodide.org) to call [docutils](https://docutils.sourceforge.io)
to convert plain-text rST-formatted content into HTML-based rich-text.

### Repository structure

The following is an overview of how the repository is organized.

#### Core application files

- 📄 `index.xhtml` — Main HTML page containing the playground interface
- 📜 `script.js` — JavaScript to convert rST→HTML using Pyodide
- 🎨 `css/` — Directory with the CSS stylesheets (building upon [Downstyler] as a base)
