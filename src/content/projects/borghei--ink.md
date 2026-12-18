---
repo: "borghei/ink"
name: "ink"
description: "A terminal markdown reader that actually looks good. Syntax highlighting, inline images, mermaid diagrams (flowcharts, sequence, git graphs, timelines, Gantt), math, 9 themes, tabs, search and a pager mode. One Rust binary."
readmeQualityOk: true
url: "https://github.com/borghei/ink"
homepage: "https://borghei.github.io/ink/"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["cli", "markdown", "markdown-reader", "markdown-viewer", "mermaid", "obsidian", "ratatui", "rust", "syntax-highlighting", "terminal"]
stars: 73
forks: 12
openIssues: 0
closedIssues: 11
watchers: 3
contributors: 9
recentReleases: 0
createdAt: "2026-03-31T11:03:09Z"
lastCommitAt: "2026-12-18T21:44:51Z"
lastReleaseAt: "2026-07-26T14:13:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 44
maintainers: ["borghei", "Oseenix", "elementalvoid"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1197137026/f072f45e-dddc-4e9f-be8e-be202446ae89"
---

A terminal markdown reader that actually looks good.

---

ink renders markdown in your terminal: code, tables, images, diagrams and math, in a reader with search, tabs and a table of contents. It also works as a `bat`-style pager for scripts and git. One binary, no dependencies, written in Rust.

## Features

- **Proper rendering.** Headings, tables with alignment, task lists, footnotes, admonitions, frontmatter and wikilinks.
- **Highlighted code.** Every major language, in bordered blocks. Press `c` to copy a block's raw source.
- **Inline images.** Real pixels on Kitty, iTerm2, WezTerm, Ghostty and Sixel terminals, half-blocks everywhere else. SVG too.
- **Mermaid diagrams.** Flowcharts, state, class and ER diagrams drawn as boxes and arrows, and sequence diagrams with lifelines. Git graphs, Gantt charts, timelines, user journeys, mindmaps and pie charts too. Wide ones can use the whole window.
- **Math and emoji.** LaTeX renders as Unicode (`√(b² - 4ac)`), display math with stacked fractions and limits, and `:rocket:` becomes 🚀.
