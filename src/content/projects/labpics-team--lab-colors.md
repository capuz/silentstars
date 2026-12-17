---
repo: "Labpics-Team/lab-colors"
name: "lab-colors"
description: "Adaptive color library for interfaces and design systems"
originalDescription: "Библиотека адаптивных цветов для интерфейсов и дизайн-систем"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/Labpics-Team/lab-colors"
homepage: "https://www.npmjs.com/package/@labpics/colors"
language: "Rust"
languages: ["Rust"]
languagePcts: [69]
topics: ["accessibility", "color", "contrast", "design-system", "design-tokens", "rust", "typescript", "wcag", "webassembly"]
stars: 5
forks: 0
openIssues: 4
closedIssues: 205
watchers: 0
contributors: 4
recentReleases: 7
createdAt: "2026-04-26T00:35:58Z"
lastCommitAt: "2026-12-17T05:09:47Z"
lastReleaseAt: "2026-11-22T20:33:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 74
maintainers: ["lemone112", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/dc1678b2d77c88169bf7fdaa1d634622fad443650f15d7f9d9401736a71c4c80/Labpics-Team/lab-colors"
---

# Lab Colors

Adaptive color library for interfaces and design systems.

Define source colors, surfaces, and the relationships between them. When the environment changes, Lab Colors recalculates colors based on the character of the original composition and the specified constraints. There is no need to create a separate palette for each theme.

[Open the live example](https://raw.githack.com/Labpics-Team/lab-colors/radix-demo/index.html) and choose your own brand color, card background, and status transparency.

## How it works

A button and a link can use the same brand blue but receive different shades. The link must be readable on the page, and the text on the button must be readable on its fill. Lab Colors takes these relationships into account when selecting colors.

Between these snapshots, only the input background color changed. On a graphite background, the button and link became lighter, and the text on the button became dark.
The source colors remained the same.
