---
repo: "fuzdev/tsv"
name: "tsv"
description: "precise language tools for TypeScript/JS, CSS, and Svelte in Rust"
readmeQualityOk: true
url: "https://github.com/fuzdev/tsv"
homepage: "https://tsv.fuz.dev/"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
topics: ["css", "formatter", "parser", "svelte", "typescript"]
stars: 29
forks: 1
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-02-10T18:59:54Z"
lastCommitAt: "2026-12-05T19:36:47Z"
lastReleaseAt: "2026-12-04T23:11:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 61
maintainers: ["ryanatkn"]
openGraphImageUrl: "https://opengraph.githubassets.com/24da16f3b7c20d8f42ffdd4ccdf52f1854423584c1f54dfc3514f0d15961b313/fuzdev/tsv"
fundingLinks: ["GITHUB:https://github.com/ryanatkn", "PATREON:https://patreon.com/ryanatkn"]
discussionCount: 4
---

# tsv

[<img src="https://raw.githubusercontent.com/fuzdev/tsv/HEAD/static/logo.svg" alt="a pixelated orange quill drawing a precise line" align="right" width="192" height="192">](https://tsv.fuz.dev/)

> precise language tools for TypeScript/JS, CSS, and Svelte in Rust - [tsv.fuz.dev](https://tsv.fuz.dev/)

tsv is a Rust toolchain for TypeScript/JS, CSS, and Svelte (and planned HTML/JSON).
It ships a formatter that closely follows [Prettier](https://prettier.io/) +
[prettier-plugin-svelte](https://github.com/sveltejs/prettier-plugin-svelte)
and a parser that can output an AST compatible with [Svelte](https://svelte.dev/)'s parser +
[acorn](https://github.com/acornjs/acorn) +
[acorn-typescript](https://github.com/sveltejs/acorn-typescript).
Alongside them are a position-preserving type stripper and an import lister.

tsv aims to simplify its covered domains and stay lean, and so it makes opinionated choices.
The formatter has a single non-configurable style, using Svelte's Prettier config.
Among other benefits, this means tsv doesn't depend on a JS runtime,
which it would need in order to resolve configs the way Prettier does,
avoiding complexity and performance costs.
