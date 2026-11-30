---
repo: "popup-plus/oxlint-config-presets"
name: "oxlint-config-presets"
description: "Oxlint configurations ported from popular ESLint styleguides"
readmeQualityOk: true
url: "https://github.com/popup-plus/oxlint-config-presets"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 18
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-28T16:31:20Z"
lastCommitAt: "2026-11-30T15:16:12Z"
status: "thriving"
tags: []
healthScore: 95
undervaluedScore: 52
maintainers: ["bartlangelaan", "github-actions[bot]", "bart-devbox-agent[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b29891815ce70ef4df3432108f977e387316f42ffe393ce569f88bd5d88d0655/popup-plus/oxlint-config-presets"
---

# oxlint-config-presets

Ready-to-use **Oxlint preset configs** ported from popular ESLint style guides.
Use these presets in your `.oxlintrc.json` using `extends`, just like ESLint shareable configs.

## Install

```sh
npm install --save-dev oxlint-config-presets
# or
pnpm add -D oxlint-config-presets
# or
yarn add -D oxlint-config-presets
```

## Quick start

Pick a preset and extend it in your `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "extends": ["./node_modules/oxlint-config-presets/airbnb.json"]
}
```

You can also compose multiple presets. Later entries override earlier ones:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "extends": [
    "./node_modules/oxlint-config-presets/airbnb.json",
    "./node_modules/oxlint-config-presets/airbnb/hooks.json",
    "./node_modules/oxlint-config-presets/@typescript-eslint/strict-type-checked.json"
  ]
}
```

> **Note**
>
> Oxlint currently expects `extends` values to be **JSON file paths** relative to your config file.
> For presets in this package, use `./node_modules/oxlint-config-presets/<config>.json`.
