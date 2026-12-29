---
repo: "master-co/ui"
name: "ui"
description: "The beautiful, HTML-first UI library. Use it your way — import, copy, or raw code."
readmeQualityOk: true
url: "https://github.com/master-co/ui"
homepage: "https://ui.master.co"
language: "MDX"
languages: ["MDX"]
languagePcts: [71]
topics: ["components", "css", "html", "master", "styles", "ui", "template"]
stars: 127
forks: 4
openIssues: 0
closedIssues: 1
watchers: 6
contributors: 6
recentReleases: 10
createdAt: "2022-04-12T19:12:04Z"
lastCommitAt: "2026-12-29T15:46:37Z"
lastReleaseAt: "2026-11-16T17:05:44Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 51
maintainers: ["1aron", "0Joy0"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/480941124/b0fe721e-bf33-455c-b927-48695b39038f"
discussionCount: 0
---

# Master UI

Native HTML and CSS interface components crafted with [Master CSS](https://css.master.co), in the Moonstone / Obsidian material: a zinc pearl in light mode, a matte obsidian in dark mode, lit from above with layered shadows.

- **A contract for each component.** `button.json` beside `button.css` lists its classes, the element each goes on, its states, its public custom properties and one correct example. People and coding agents write to it, and `master-ui check` reports markup that breaks it.
- **Native elements first.** Components style `<button>`, `<select>` and `<input role="switch">`, keeping their keyboard, form and accessibility behavior. The few patterns with no native element ship a reference script that only moves attributes.
- **One stylesheet per component.** Rules live in `@layer components.ui`, inside the `components` layer, and read Master CSS theme tokens, so utilities in markup always win, and so does a rule of your own in `@layer components`.
- **The theme is only a theme.** A component never writes a color of its own; `themes/paper.css` and `themes/porcelain.css` are two more materials built from tokens alone.
