---
repo: "devdesiignn/ng-locations"
name: "ng-locations"
description: "A zero-dependency TypeScript library for querying Nigerian states, LGAs, universities, airports, land mass, and geo-political zones. Works anywhere JavaScript runs — Node.js, React, Vue, Svelte, or plain JS."
readmeQualityOk: true
url: "https://github.com/devdesiignn/ng-locations"
homepage: "https://www.npmjs.com/package/ng-locations"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["airports", "lgas", "nigeria", "states", "universities", "geo-political-zone", "land-mass"]
stars: 5
forks: 4
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2024-07-17T14:56:01Z"
lastCommitAt: "2026-12-28T12:14:31Z"
lastReleaseAt: "2026-12-28T12:17:32Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 91
maintainers: ["devdesiignn", "dependabot[bot]", "AndreLBGit"]
openGraphImageUrl: "https://opengraph.githubassets.com/52d18d0c8827f9a2ffb4d0ebcf05a586cca8a9083f092d4d079132e80fcb5174/devdesiignn/ng-locations"
---

# ng-locations

> A zero-dependency TypeScript library for querying Nigerian states, LGAs, universities, airports, land mass, and geo-political zones. Works anywhere JavaScript runs — Node.js, React, Vue, Svelte, or plain JS.

---

## Install

```bash
npm install ng-locations
# or
yarn add ng-locations
# or
pnpm add ng-locations
```

> Upgrading from 1.x? See the [2.0 migration guide](https://github.com/devdesiignn/ng-locations/blob/HEAD/CHANGELOG.md#migrating-from-1x-to-20).

---

## Key Features

- **All 774 LGAs** across the 36 states and the FCT
- **Search by name or ID** — pass a state name like `"Lagos"` or its UUID interchangeably
- **Forgiving lookups** — casing, extra spaces, hyphens, slashes and apostrophes are ignored, a trailing "State" is accepted, and `"FCT"` / `"Abuja"` resolve to the Federal Capital Territory
- **Simple not-found handling** — lookups return `undefined` when nothing matches
- **Full TypeScript support** — typed functions, exported data types, and union types for zones and categories
- **Zero dependencies**, **framework-agnostic**, ships as both **ESM and CommonJS**

---
