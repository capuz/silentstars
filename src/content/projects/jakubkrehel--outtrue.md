---
repo: "jakubkrehel/outtrue"
name: "outtrue"
description: "A set of lint rules that ensure your agents build better interfaces."
readmeQualityOk: true
url: "https://github.com/jakubkrehel/outtrue"
homepage: "https://www.npmjs.com/package/outtrue"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 195
forks: 4
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-24T03:48:45Z"
lastCommitAt: "2026-12-15T16:56:08Z"
lastReleaseAt: "2026-12-10T00:22:29Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 98
undervaluedScore: 35
maintainers: ["jakubkrehel", "dependabot[bot]", "salasebas"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1469617398/3a6e5ea2-416c-4e14-a2a8-cf885b0e80b2"
---

# outtrue

Outtrue checks JSX and Tailwind code with Oxlint or ESLint. ESLint also checks [Svelte, Vue and Astro templates](#svelte-vue-and-astro). One plugin provides 81 rules. Every rule starts with `outtrue/` and tells you what to change.

## Get started

For `.svelte`, `.vue` or `.astro` files, use the [ESLint template setup](#svelte-vue-and-astro) to check markup as well as scripts. For JSX, start with Oxlint or use [ESLint](#eslint).

```sh
npm i -D oxlint outtrue
```

Start with this in `.oxlintrc.json`:

```json
{
  "extends": ["./node_modules/outtrue/configs/recommended.json"]
}
```

**Upgrading from 0.8.x?** `recommended` now combines general and design-system checks. Read the [migration guide](#migrating-from-08x) before updating.

## Presets

Start with `recommended` or `strict`. Add `opinionated` to either for house style.
