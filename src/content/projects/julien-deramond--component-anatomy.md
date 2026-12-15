---
repo: "julien-deramond/component-anatomy"
name: "component-anatomy"
description: "Framework-agnostic interactive component anatomy for design system docs — annotate the DOM, get synced hover highlights."
readmeQualityOk: true
url: "https://github.com/julien-deramond/component-anatomy"
homepage: "https://julien-deramond.github.io/component-anatomy/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [81]
topics: ["astro-component", "component-anatomy", "design-system", "design-systems", "storybook-addon", "astro", "documentation"]
stars: 28
forks: 2
openIssues: 0
closedIssues: 9
watchers: 1
contributors: 3
recentReleases: 3
createdAt: "2026-06-29T16:48:51Z"
lastCommitAt: "2026-12-15T15:08:07Z"
lastReleaseAt: "2026-10-01T18:22:36Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 97
undervaluedScore: 51
maintainers: ["julien-deramond", "dependabot[bot]", "sjuareza11"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1284233029/224aacd7-bff0-4c31-a77a-01d8fc365d93"
fundingLinks: ["GITHUB:https://github.com/julien-deramond", "BUY_ME_A_COFFEE:https://buymeacoffee.com/ju.lien"]
discussionCount: 0
---

·
  ·
  ·

## The problem

Design systems document component anatomy as static annotated images exported from Figma. Those images go stale, live in a design file most developers can't access, and offer no interactivity.

**Component Anatomy** turns `data-part` attributes on live DOM elements into an interactive, synchronized documentation panel — directly alongside the rendered component:

- Hover a part name in the panel → an overlay highlights the matching element(s) on the live component
- Hover a `data-part` element → the panel scrolls to and highlights the matching entry
- Turn on `markers` → every part carries a numbered badge at once, matching its number in the panel, so the anatomy also reads on a touch screen or in a screenshot
