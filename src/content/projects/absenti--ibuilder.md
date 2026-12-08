---
repo: "Absenti/iBuilder"
name: "iBuilder"
description: "Build Switch games you own into a native iOS app, on the iPhone itself. Rust chain + .NET iOS app."
readmeQualityOk: true
url: "https://github.com/Absenti/iBuilder"
language: "Rust"
languages: ["Rust"]
languagePcts: [81]
topics: ["ios", "metal", "nintendo-switch", "rust", "sidestore"]
stars: 80
forks: 8
openIssues: 4
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 7
createdAt: "2026-11-22T00:56:01Z"
lastCommitAt: "2026-12-08T18:01:06Z"
lastReleaseAt: "2026-11-23T14:31:19Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 82
undervaluedScore: 21
maintainers: ["Absenti", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2d75b57973ecc06cdeea7c16145198183728cb0843641c365e300efcd7185016/Absenti/iBuilder"
---

# iBuilderNX

iBuilderNX turns a Nintendo Switch game you own into a game that runs natively on an iPhone or iPad. The whole
conversion runs **on the device itself**: a SwiftUI app drives a Rust core that reads your own dump, rewrites the game's
ARM64 code for iOS, translates its shaders to Metal ahead of time and grafts it onto a prebuilt emulation engine host
(nxnative with the NX2Apple patches). The game then runs inside the app's process, with no CPU translation.

Version **0.2.0**, still experimental: results vary from game to game. It replaces iBuilder 0.1.x under the same bundle
identifier (`dev.ibuilder.app`): an installed iBuilder is updated in place and keeps its saves and `prod.keys`; its
built games come from another engine and are offered for a rebuild.

> **Warning**
>
> **No games, no keys, no firmware are provided**, and the app never downloads any.
> Use iBuilderNX **only with games you own**, dumped from your own console, with the **keys dumped from your own
> console** (`prod.keys`). Not affiliated with, authorised or endorsed by Nintendo or Apple. Personal and educational
> use only; piracy is not supported.
