---
repo: "iduuck/systomic"
name: "systomic"
description: "Oxlint rules (JS plugin) that turn your design system into fixed rules."
readmeQualityOk: true
url: "https://github.com/iduuck/systomic"
homepage: "https://systomic.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [81]
topics: ["antislop", "design", "oxlint", "plugin", "rules"]
stars: 147
forks: 5
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 6
createdAt: "2026-12-02T09:47:48Z"
lastCommitAt: "2026-12-16T09:09:35Z"
lastReleaseAt: "2026-12-15T13:55:13Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 89
undervaluedScore: 32
maintainers: ["iduuck", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1480527827/812dddc0-6c4d-4952-b9c8-b27f2cd1bc54"
---

Oxlint rules (JS plugin) that turn your design system into fixed rules.

The plugin is called `systomic`, so every rule is `systomic/<rule>`, and settings live under `settings.systomic`.

## Usage

```sh
npm install --save-dev systomic oxlint
# optional, for .css / .scss files:
npm install --save-dev stylelint
```

```jsonc
// .oxlintrc.json
{
  "extends": ["./node_modules/systomic/configs/recommended.json", "./node_modules/systomic/configs/suggestions.json"],
  "settings": {
    // Import alias prefix and the folder it maps to, relative to the nearest package.json. This is the default.
    "systomic": { "alias": { "@/": "src/" } }
  }
}
```

```js
// stylelint.config.mjs: the same rules for .css / .scss files
export default { extends: ["systomic/configs/stylelint.mjs"] };
```

Two presets:

- **Rules** (`configs/recommended.json`): violations of the design-system contract. Severity `error` or `warn`.
- **Suggestions** (`configs/suggestions.json`): good practice that is not strictly part of the design system. Always `warn`, never failing CI.
