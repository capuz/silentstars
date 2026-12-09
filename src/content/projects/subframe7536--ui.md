---
repo: "subframe7536/ui"
name: "ui"
description: "Unstyled, accessible UI primitives built natively for SolidJS 2.0"
readmeQualityOk: true
url: "https://github.com/subframe7536/ui"
homepage: "http://ui.subf.dev/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-12-02T09:56:37Z"
lastCommitAt: "2026-12-09T16:14:16Z"
lastReleaseAt: "2026-12-08T13:16:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 51
maintainers: ["subframe7536"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1480538010/e78b8482-63a2-4037-83f0-ce213050946c"
---

# @subf/ui

Unstyled, accessible UI primitives built natively for **SolidJS 2.0**, inspired by [Base UI](https://base-ui.com) ergonomics.

- **Built for SolidJS 2.0** — Written in plain Solid JSX with fine-grained reactivity. No React compatibility layer.
- **Accessible by default** — Keyboard navigation, focus management, and ARIA attributes work out of the box.
- **Bring your own styles** — Ships zero CSS. Style with any tool (UnoCSS, Tailwind, CSS Modules, plain CSS) using `data-*` state attributes, CSS variables, or `class` / `style` functions.
- **Small and tree-shakeable** — Import each component from its own path (`@subf/ui/dialog`). The only runtime dependency is `@floating-ui/dom`.
- **Familiar API** — Same parts, props, and behavior as [Base UI](https://base-ui.com), so its docs and examples translate directly.

## Quick Start

### Install

```bash
pnpm add @subf/ui solid-js @solidjs/web
```

### Usage

Import components from their subpath entry (recommended) or from `@subf/ui`:
