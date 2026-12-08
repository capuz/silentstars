---
repo: "frigate-nvr/image-annotator"
name: "image-annotator"
description: "An opinionated image annotation component designed for Frigate+"
readmeQualityOk: true
url: "https://github.com/frigate-nvr/image-annotator"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
stars: 11
forks: 2
openIssues: 2
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2024-09-04T12:31:11Z"
lastCommitAt: "2026-12-08T13:44:17Z"
lastReleaseAt: "2025-03-30T11:47:29Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 64
undervaluedScore: 36
maintainers: ["frigate-agents[bot]", "blakeblackshear"]
openGraphImageUrl: "https://opengraph.githubassets.com/91f61f9b8afd7713c381049a7a20721285fce37662430a31dcab95d4572cf1d0/frigate-nvr/image-annotator"
---

# Frigate+ Image Annotator

This is an opinionated image annotation component designed for Frigate+.

[Storybook Demo](https://frigate-nvr.github.io/image-annotator/)

## Dependencies

The library ships no CSS of its own. Its components use Tailwind CSS class names, and your app's Tailwind generates the styles. It works with Tailwind CSS 3.4.7 or later and with Tailwind CSS 4.

```shell
npm install -D tailwindcss @tailwindcss/forms
```

`@tailwindcss/forms` styles the label `<select>` and the "Difficult?" checkbox.

## Configuration

Whichever version you use, Tailwind has to scan the library's built files, and your theme needs a `primary` colour palette: the components use `primary-200` to `primary-900`. The palette below is the one this library is developed with.

### Tailwind CSS 3

In `tailwind.config.js`:
