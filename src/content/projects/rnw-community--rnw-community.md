---
repo: "rnw-community/rnw-community"
name: "rnw-community"
description: "Typescript NestJS, ReactNative, React packages for your enterprise level projects"
readmeQualityOk: true
url: "https://github.com/rnw-community/rnw-community"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [81]
stars: 82
forks: 30
openIssues: 0
closedIssues: 202
watchers: 2
contributors: 23
recentReleases: 0
createdAt: "2020-04-20T07:38:09Z"
lastCommitAt: "2026-12-24T10:49:50Z"
lastReleaseAt: "2022-07-26T18:13:31Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 98
undervaluedScore: 52
maintainers: ["vitalyiegorov", "bojidar-danchev"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/257206457/8ea10a83-25b7-4c99-b7cb-f2382b6512c7"
fundingLinks: ["GITHUB:https://github.com/rnw-community"]
---

# rnw-community

TypeScript packages for NestJS, React, React Native and React Native Web.

This Bun + Turbo monorepo publishes every `@rnw-community/*` package from one place. The packages include shared type
guards and helpers, method decorators that work with any framework, NestJS RxJS modules, and React Native UI and
payments libraries. Each package:

- is published as both ESM and CommonJS, with type declarations
- requires Node 22 or later
- is checked with strict TypeScript, ESLint, publint and attw
- must pass its coverage gate: 100% of lines and functions on `bun test`, 99.9% of all four metrics on Vitest

## Packages

[Browse the documentation](https://rnw-community.github.io/rnw-community/) to search all packages and explore API examples.

Each package directory has a `readme.md` (the public API, with an example for every export), an `AGENTS.md` (layout and
patterns) and an `llms.txt` (an entry point for agents). [`llms.txt`](https://github.com/rnw-community/rnw-community/blob/HEAD/llms.txt) at the repository root indexes all
of them.
