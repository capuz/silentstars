---
repo: "drylikov/Config"
name: "Config"
description: "Shared TypeScript, ESLint, and Prettier configuration presets for clean, consistent JavaScript & TypeScript projects."
readmeQualityOk: true
url: "https://github.com/drylikov/Config"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [98]
topics: ["json-schema", "code-style", "config", "configuration", "eslint", "eslint-config", "formatting", "javascript", "linting", "nodejs"]
stars: 5
forks: 5
openIssues: 0
closedIssues: 0
watchers: 6
contributors: 1
recentReleases: 0
createdAt: "2024-06-08T21:24:53Z"
lastCommitAt: "2026-12-27T18:26:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 80
undervaluedScore: 79
maintainers: ["drylikov"]
openGraphImageUrl: "https://opengraph.githubassets.com/36d2eab0303f07ed66d95c892a4b33092102730e5e764fac1915dfae02ca3bfc/drylikov/Config"
---

# Config

> Shared TypeScript, ESLint, and Prettier configuration presets for clean, consistent JavaScript & TypeScript projects.

## What's Included

| File              | Purpose                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------- |
| `.eslintrc.js`    | Main TypeScript ESLint configuration extending `@typescript-eslint` and `prettier`                            |
| `.eslintrc_js.js` | Base JavaScript ESLint rules reused by `.eslintrc.js`                                                         |
| `.eslintignore`   | Default ignore paths (`node_modules`, `dist`, `coverage`)                                                     |
| `prettierrc.json` | Prettier formatting rules (`semi: false`, `bracketSpacing: false`, `printWidth: 100`, `trailingComma: "es5"`) |
| `tsconfig.json`   | Strict TypeScript compiler preset targeting `ES2018` / `CommonJS`                                             |

## Installation

Install directly from GitHub:

```bash
npm install --save-dev github:drylikov/Config
```
