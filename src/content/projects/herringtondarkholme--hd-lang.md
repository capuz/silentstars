---
repo: "HerringtonDarkholme/hd-lang"
name: "hd-lang"
description: "Rustic Effects on Pythonic Goland"
readmeQualityOk: true
url: "https://github.com/HerringtonDarkholme/hd-lang"
homepage: "https://herringtondarkholme.github.io/hd-lang/"
language: "WebAssembly"
languages: ["WebAssembly", "Rust"]
languagePcts: [50, 33]
topics: ["programming-language", "hd-lang"]
stars: 65
forks: 3
openIssues: 19
closedIssues: 3273
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-07-19T04:44:06Z"
lastCommitAt: "2026-12-27T15:15:29Z"
lastReleaseAt: "2026-12-24T04:37:09Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 99
undervaluedScore: 43
maintainers: ["claude", "HerringtonDarkholme"]
openGraphImageUrl: "https://opengraph.githubassets.com/9c7e590501dcd2999109fc80855ca590d6d2db9bcef27f7d76e4b4043ff4c058/HerringtonDarkholme/hd-lang"
---

# hd-lang

**Rustic Effects on Pythonic Goland.**

A statically typed, indentation-based language that compiles to WebAssembly,
built for code that AI writes and humans review. hd is experimental: the
language and its standard library still change.

[Website](https://herringtondarkholme.github.io/hd-lang/) ·
[Playground](https://herringtondarkholme.github.io/hd-lang/playground.html) ·
[Learn hd in 10 minutes](https://github.com/HerringtonDarkholme/hd-lang/blob/HEAD/website/guide/LEARN_IN_10_MINUTES.md) ·
[Specification](https://github.com/HerringtonDarkholme/hd-lang/blob/HEAD/spec/README.md) ·
[Discord](https://discord.gg/WEY7JdtAf)

## A taste: algebraic effects in orbit

A satellite reports to Earth by radio. The radio and the clock are
**effects**: things the code needs from the world outside it. hd handles
them as **algebraic effects**, emulated with three pieces:
