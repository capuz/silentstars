---
repo: "nebrius/import-integrity-lint"
name: "import-integrity-lint"
description: "High-performance ESLint/Oxlint plugin that catches dead code, broken imports, and architectural violations. Optimized for monorepos."
readmeQualityOk: true
url: "https://github.com/nebrius/import-integrity-lint"
homepage: "https://nebrius.github.io/import-integrity-lint/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["eslint", "eslint-plugin"]
stars: 38
forks: 1
openIssues: 0
closedIssues: 7
watchers: 2
contributors: 1
recentReleases: 1
createdAt: "2025-01-09T22:22:08Z"
lastCommitAt: "2026-12-12T18:46:54Z"
lastReleaseAt: "2026-10-15T07:37:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 42
maintainers: ["nebrius"]
openGraphImageUrl: "https://opengraph.githubassets.com/2536b88aa250ad0df79bf7453579221cfd491e2789452a2a26a1339fe8977a1d/nebrius/import-integrity-lint"
---

# Import Integrity

Helps keep imports correct and tidy.

A high-performance ESLint and Oxlint plugin for analyzing import and export relationships across your codebase. It catches dead code, broken imports, and architectural violations that other tools miss, while running faster than most alternatives.

- 👻 **Finds dead exports** that other tools can't, like exports only used in tests
- 🗂️ **Keeps your code organized** through architectural rules that scale with your codebase
- 📦 **Built for monorepos** with first-class cross-package analysis
- 🤖 **Guardrails for agentic coding** that catch common AI-generated mistakes before they ship

## Quickstart

Install:

```bash
npm install --save-dev import-integrity-lint
```

### ESLint

Minimal `eslint.config.js`:

```js
import { defineConfig } from 'eslint/config';
import importIntegrityPlugin from 'import-integrity-lint';

export default defineConfig([
  {
    settings: {
      'import-integrity': {
        packageRootDir: import.meta.dirname,
      },
    },
  },
  importIntegrityPlugin.configs.recommended,
]);
```
