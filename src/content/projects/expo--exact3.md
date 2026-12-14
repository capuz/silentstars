---
repo: "expo/exact3"
name: "exact3"
description: "Exact's core, rebuilt"
readmeQualityOk: true
url: "https://github.com/expo/exact3"
language: "Rust"
languages: ["Rust"]
languagePcts: [83]
stars: 6
forks: 5
openIssues: 12
closedIssues: 94
watchers: 0
contributors: 29
recentReleases: 0
createdAt: "2026-11-14T21:32:01Z"
lastCommitAt: "2026-12-14T10:03:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 97
undervaluedScore: 66
maintainers: ["ccheever"]
openGraphImageUrl: "https://opengraph.githubassets.com/2521db0a02704ce6720272d7cbd721f66a968ed7701457656812f035b9cf8823/expo/exact3"
---

# exact3

**Exact** is a framework for building apps for the web, iOS, Android, and later desktop and embedded hosts from one source. App authoring follows the `Contract → .ts → Rust` ladder ([LLP 1208](https://github.com/expo/exact3/blob/HEAD/llp/1208-ibex3-and-the-three-language-data-layer.rfc.md), [LLP 1229](https://github.com/expo/exact3/blob/HEAD/llp/1229-rust-reload-policy.rfc.md)): UI, schemas, queries, and closed synced writes are declared in Contract with CSS layout and styling; ordinary app logic is written in TypeScript (compiled to `.ibc` on `ibex3` on mobile and plain ESM on the web); custom Rust is reserved for deterministic games in `game/`, codecs, and native bindings. Each host presents the shared scene through the platform's own views and controls (the DOM on the web, UIKit on iOS, HWUI and native views on Android).

**exact3** holds the properties of [LLP 1172](https://github.com/expo/exact3/blob/HEAD/llp/1172-exact-at-full-speed.rfc.md) from the start:
