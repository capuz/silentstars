---
repo: "aidenybai/tla-ts"
name: "tla-ts"
description: "Formally verify TypeScript code with TLA+"
readmeQualityOk: true
url: "https://github.com/aidenybai/tla-ts"
homepage: "https://tla-ts.com/"
language: "TLA"
languages: ["TLA", "TypeScript"]
languagePcts: [61, 36]
topics: ["formal-verification", "tlaplus", "typescript"]
stars: 343
forks: 15
openIssues: 20
closedIssues: 47
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-10-26T08:07:52Z"
lastCommitAt: "2026-12-16T13:46:09Z"
lastReleaseAt: "2026-12-03T17:37:35Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 93
undervaluedScore: 29
maintainers: ["aidenybai"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce7532a244485169564b7ae02ef1bde563b9010cad4de95c5cde8d743eb6a6aa/aidenybai/tla-ts"
---

TLA-ts

Formally verify TypeScript code with [TLA+](https://github.com/tlaplus/tlaplus).

Under the hood, TLA-ts is a transpiler that turns TypeScript/JavaScript into TLA+. It uses a 1:1 reimplementation of [TLC](https://github.com/tlaplus/tlaplus)/[TLAPM](https://proofs.tlapl.us) in TypeScript that runs 2× faster.

[View playground](https://tla-ts.com)

## How it works

1. Run `npx tla [file].ts`.
2. TLA-ts transpiles TypeScript into TLA+.
3. TLA-ts model checks TypeScript code and finds violations.

Here, TLA-ts checks a counter:

```ts
// counter.ts
let count = 0;

export const increment = () => {
  count += 1;
};

export const small = () => count < 3;
```

TLA-ts transpiles it into this TLA+ module:

```tla
---- MODULE Counter ----
EXTENDS Integers, Sequences, FiniteSets, TLC
VARIABLES count
vars == <<count>>
Init == count = 0
increment == count' = count + 1
Next == increment
Spec == /\ Init
        /\ [][Next]_vars
small == count < 3 \* violated after three calls to increment
====
```

## Install

Paste this prompt into your coding agent:
