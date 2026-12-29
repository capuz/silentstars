---
repo: "tonioloewald/tosijs-schema"
name: "tosijs-schema"
description: "schema-first types for Typescript and Javascript"
readmeQualityOk: true
url: "https://github.com/tonioloewald/tosijs-schema"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 22
forks: 0
openIssues: 1
closedIssues: 12
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2025-11-21T18:47:57Z"
lastCommitAt: "2026-12-29T12:00:47Z"
lastReleaseAt: "2026-12-23T11:57:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 64
maintainers: ["tonioloewald"]
openGraphImageUrl: "https://opengraph.githubassets.com/4c1b0f8a403e6608985078d356b37b19d645e75461e18c5af3c759bed1ce09fc/tonioloewald/tosijs-schema"
---

# tosijs-schema

[npm](https://www.npmjs.com/package/tosijs-schema) | [github](https://github.com/tonioloewald/tosijs-schema) | [discord](https://discord.gg/ramJ9rgky5) | [examples](https://github.com/tonioloewald/tosijs-schema/blob/main/examples.md)

A **schema-first** validation library. Define schemas, infer TypeScript types, validate efficiently.

Your schemas are plain JSON Schema: store them, send them, or hand them to an LLM. No dependencies, no code generation, no `eval`.

> **Upgrading?** 1.17.0 is a breaking release, for very few: a call that does an extreme amount of work now fails instead of running on. From 1.15 or older, 1.16.0 matters more: every item of a long list is checked. [What to change](https://github.com/tonioloewald/tosijs-schema/blob/HEAD/UPGRADING.md).

## Installation

```bash
npm install tosijs-schema
```

Needs an ES2020 runtime (any current browser, Node 14+, Bun, Deno). The published types use `ReadonlySet`, so a TypeScript consumer needs `lib` ES2015 or later, which every non-ES5 `target` already includes. The release smoke test typechecks a consumer at `target: es2020` with `skipLibCheck` off.
