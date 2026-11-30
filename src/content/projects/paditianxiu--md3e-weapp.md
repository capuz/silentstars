---
repo: "paditianxiu/md3e-weapp"
name: "md3e-weapp"
description: "Using MD3E in WeChat Mini Programs"
originalDescription: "微信小程序使用MD3E"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/paditianxiu/md3e-weapp"
language: "Vue"
languages: ["Vue", "TypeScript"]
languagePcts: [40, 29]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-29T08:36:02Z"
lastCommitAt: "2026-11-30T12:40:31Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 35
maintainers: ["paditianxiu"]
openGraphImageUrl: "https://opengraph.githubassets.com/41cdb02a56202e5101a72deae161cc729b60b2887f4eacb716e1b7263190ba97/paditianxiu/md3e-weapp"
---

# weapp-vite-wevu-template

A minimal template for `weapp-vite` + `wevu` (Vue SFC).

## Usage

### Development

- `pnpm dev`

- `pnpm dev --open` builds the project and launches WeChat Developer Tools directly

### Recommended Style

- For pages and components, prefer the Vue `<script setup>` (compiler macros) style
- Use `<json>` custom blocks for configuration
- The `pages` in `app.json` are generated automatically by `weapp-vite/auto-routes`
- Validation examples for layout, subpackages, router, and so on are in `e2e-apps/template-wevu-regression`

### Build

`pnpm build`

### Web Preview and Build

- `pnpm dev:web`
- `pnpm build:web`

### Open WeChat Developer Tools

`pnpm open`

## md3e Button

From the home page, go to the Button example page to see five appearances, five size levels, and the pressed, disabled, and selected effects. Theme variables are in `src/md3e/theme.css`, which is imported by `src/app.vue`. Add `md3e-theme--dark` to any container to switch the component theme within that container.
