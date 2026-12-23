---
repo: "m-mdy-m/m-mdy-m.github.io"
name: "m-mdy-m.github.io"
description: "personal website"
readmeQualityOk: true
url: "https://github.com/m-mdy-m/m-mdy-m.github.io"
homepage: "https://m-mdy-m.github.io/"
language: "Astro"
languages: ["Astro", "TypeScript"]
languagePcts: [60, 24]
stars: 30
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-03-28T21:43:20Z"
lastCommitAt: "2026-12-23T10:44:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 48
undervaluedScore: 44
maintainers: ["m-mdy-m"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d8e9d73c6dce3490baf19abb1c015ae6e95ab1cfdddca568f7eb32b4d727938/m-mdy-m/m-mdy-m.github.io"
---

# Mahdi Mamashli — Personal Site

A minimal, card-based portfolio and writing site built with [Astro](https://astro.build).

The site brings together selected software projects, open-source work, technical writing, books, and links to the wider publishing ecosystem.

## Local development

Requirements: Node.js 22 and pnpm 9.

```sh
git clone https://github.com/m-mdy-m/m-mdy-m.github.io.git
cd m-mdy-m.github.io
pnpm install
pnpm dev
```

Create a production build:

```sh
pnpm build
pnpm preview
```

## Structure

- `src/pages/index.astro` — home page and selected work.
- `src/pages/projects/index.astro` — curated project catalogue.
- `src/pages/about/index.astro` and `src/pages/contact/index.astro` — profile and contact pages.
- `src/content/` — books, papers, articles, and notes.
- `src/layouts/Layout.astro` — shared site shell.
- `src/styles/global.css` — design tokens and responsive styles.
