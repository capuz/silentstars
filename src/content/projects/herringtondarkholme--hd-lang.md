---
repo: "HerringtonDarkholme/hd-lang"
name: "hd-lang"
description: "Rustic Effects on Pythonic Goland"
readmeQualityOk: true
url: "https://github.com/HerringtonDarkholme/hd-lang"
homepage: "https://herringtondarkholme.github.io/hd-lang/"
language: "Rust"
languages: ["Rust", "WebAssembly"]
languagePcts: [67, 25]
topics: ["programming-language"]
stars: 54
forks: 2
openIssues: 16
closedIssues: 2650
watchers: 0
contributors: 3
recentReleases: 5
createdAt: "2026-07-19T04:44:06Z"
lastCommitAt: "2026-12-04T20:31:30Z"
lastReleaseAt: "2026-12-03T23:25:40Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 97
undervaluedScore: 45
maintainers: ["HerringtonDarkholme"]
openGraphImageUrl: "https://opengraph.githubassets.com/a667f0e033141eacc6eb97d8c481d4b89252ed69e92998c1d2e3a19646322898/HerringtonDarkholme/hd-lang"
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
