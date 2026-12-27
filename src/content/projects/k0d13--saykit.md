---
repo: "k0d13/saykit"
name: "saykit"
description: "Framework agnostic translation framework"
readmeQualityOk: true
url: "https://github.com/k0d13/saykit"
homepage: "https://saykit.js.org"
language: "TypeScript"
languages: ["TypeScript", "MDX"]
languagePcts: [80, 20]
stars: 7
forks: 1
openIssues: 6
closedIssues: 35
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-08-08T00:02:40Z"
lastCommitAt: "2026-12-27T10:32:13Z"
lastReleaseAt: "2026-07-17T22:57:44Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 93
undervaluedScore: 80
maintainers: ["k0d13", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4fb82a0b4db51b1227d1a142cbbef88bbfe87f1e1a02add47707bd5078cf7dee/k0d13/saykit"
fundingLinks: ["GITHUB:https://github.com/k0d13", "KO_FI:https://ko-fi.com/apteryx"]
---

# SayKit

> Compile-time i18n for JavaScript, TypeScript, React, Next.js, TanStack Start, Carbon, and more.

SayKit is a framework-agnostic internationalisation toolkit built around compile-time message extraction, typed configuration, and small runtime primitives. You write messages inline with tagged templates or JSX, and SayKit takes care of extracting them into translation files, generating stable identifiers, and rendering them at runtime.

> **Warning**
>
> SayKit is under active development. APIs may change before the stable 1.0 release.

## Highlights

- Tagged-template and JSX authoring: `` say`Hello, ${name}!` `` or `<Say>Hello, {name}!</Say>`
- Compile-time extraction from JS, TS, JSX, and TSX via Babel or unplugin
- ICU MessageFormat for plurals, ordinals, and select, compiled ahead of time
- Typed `saykit.config.ts` with a Zod-validated schema
- A small core runtime, with optional framework adapters
- Catalogues compile to plain `.js` modules: no parser, no loader, nothing to configure in your bundler
