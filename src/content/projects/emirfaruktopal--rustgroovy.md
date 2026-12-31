---
repo: "emirfaruktopal/rustgroovy"
name: "rustgroovy"
description: "Run Groovy scripts without a JVM: an independent interpreter for a subset of Groovy, written in Rust. Not affiliated with the Apache Software Foundation."
readmeQualityOk: true
url: "https://github.com/emirfaruktopal/rustgroovy"
homepage: "https://rustgroovy.vercel.app"
language: "Rust"
languages: ["Rust"]
languagePcts: [83]
topics: ["bytecode", "cli", "groovy", "groovy-language", "interpreter", "programming-language", "rust", "scripting-language"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-12-17T06:49:37Z"
lastCommitAt: "2026-12-31T11:23:01Z"
lastReleaseAt: "2026-12-31T10:52:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 80
undervaluedScore: 57
maintainers: ["emirfaruktopal"]
openGraphImageUrl: "https://opengraph.githubassets.com/b863078e7e7132785f4fbcf6d5009b14bddba5ce2f29068762109a200111311c/emirfaruktopal/rustgroovy"
fundingLinks: ["PATREON:https://patreon.com/emirfaruktopal"]
---

# rustgroovy

A Groovy interpreter written in Rust that runs scripts without a JVM.

**Website:** [rustgroovy.vercel.app](https://rustgroovy.vercel.app/)

`rustgroovy` runs as a single binary with its own parser, bytecode interpreter, garbage collector and libraries. It covers a large subset of Groovy, is checked against [Apache Groovy](https://groovy-lang.org/) 6.0.1, starts in a few milliseconds, and can use Java libraries if Java is installed.

> This is an independent project. It is not affiliated with, sponsored by or endorsed by the Apache Software Foundation, whose trademarks include Groovy and Apache Groovy.

```groovy
import static java.lang.Math.max

record Player(String name, int points) {}

def players = [new Player('Ada', 70), new Player('Linus', 95)]
println players.findAll { it.points > 80 }*.name    // [Linus]
println max(players[0].points, players[1].points)   // 95
```

## Installation

Prebuilt binaries are published on the [Releases](https://github.com/emirfaruktopal/rustgroovy/releases) page for Linux (`x86_64`) and Windows (`x86_64`). Neither Rust nor Java is required. `SHA256SUMS` has the checksums of the archives.
