---
repo: "Esposter/Esposter"
name: "Esposter"
description: "Esposter is a nice and casual place for posting random things."
readmeQualityOk: true
url: "https://github.com/Esposter/Esposter"
homepage: "https://esposter.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["nuxt", "vue", "drizzle-orm", "pinia", "trpc", "zod", "chat", "monorepo", "phaser", "pnpm"]
stars: 28
forks: 2
openIssues: 1
closedIssues: 2281
watchers: 1
contributors: 6
recentReleases: 10
createdAt: "2022-06-28T00:50:56Z"
lastCommitAt: "2026-12-30T11:10:40Z"
lastReleaseAt: "2026-12-27T20:10:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 70
maintainers: ["Q16solver"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/508107028/d79eb478-4c37-404b-b1ac-de5d205a92fa"
---

> **Experimental.** Every published package in this repository is experimental. Its exports, build entries and files may change or be removed in any release, including a minor release. See [Stability](https://github.com/Esposter/Esposter/blob/HEAD/openspec/specs/architecture/monorepo-tooling/design.md#stability-every-published-package-is-experimental).

## Table of Contents

- 🧱 [The Stack](#the-stack)
- 🏠 [Local Development](#local-development)
- 🧭 [Architecture](#architecture)
- 📦 [Packages](#packages)
- 🔌 [Claude Code Plugins](#claude-code-plugins)
- 🤝 [Community](#community)
- ⚖️ [License](#license)

---

## <a name="the-stack">🧱 The Stack</a>

### Toolchain

          The unified toolchain for the web: Vite, Vitest, oxlint, oxfmt and the <code>vp</code> command in one install.
          The Vue toolchain in Rust: it compiles the Vue packages' components, lints every template, formats every component, and gives tsrs the
          The Rust port of the TypeScript 7 checker. It typechecks every package and runs oxlint's type-aware rules.
