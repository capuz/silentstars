---
repo: "rattle-foundation/rattle"
name: "rattle"
description: "The Rattle programming language (rattle-lang), continued by the Rattle Foundation: Rust-like, with a compiler and a proof assistant (AnTT) that check that your code keeps its promises. Formal verification, with downloads for Linux and Windows. Independent community project, not affiliated with Anthropic."
readmeQualityOk: true
url: "https://github.com/rattle-foundation/rattle"
homepage: "https://rattlefoundation.org"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
topics: ["compiler", "formal-verification", "programming-language", "proof-assistant", "rust", "type-theory", "antt", "dependent-types", "rattle", "rattle-lang"]
stars: 118
forks: 47
openIssues: 85
closedIssues: 148
watchers: 0
contributors: 102
recentReleases: 4
createdAt: "2026-12-22T11:49:49Z"
lastCommitAt: "2026-12-29T05:35:31Z"
lastReleaseAt: "2026-12-27T14:24:06Z"
status: "newborn"
tags: ["needs_contributors"]
healthScore: 92
undervaluedScore: 38
maintainers: ["AlxcBTW", "insalata-fresca", "jsl"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1507051990/c7dd5d68-bcd8-4c88-bca3-d5c4d1b52f7d"
---

Sponsored by<br>

Rattle is a programming language that proves your code does what you say it does. You write a function as you would in Rust and state above it what it guarantees; Rattle proves the guarantee for every input the function accepts, whenever it returns, or shows you where the proof fails. This project is a group of volunteers, not a registered foundation, and everyone can contribute. New here? [The website](https://rattlefoundation.org/) shows in a minute what it is about, and [the documentation](https://docs.rattlefoundation.org/) has the guide and the reference in one place.

## What a proof covers

[The threat model](https://github.com/rattle-foundation/rattle/blob/HEAD/rattle/docs/THREAT_MODEL.md) lists what is trusted and every hole we know of.

## Get started

To try Rattle without installing it, use the [Rattle playground](https://rattleplayground.dev), an independent site by [Mabon Gwyn](https://github.com/Maby0). It proves and runs your program on its own server, with our compiler.

On Linux with an x86-64 processor (AVX2) and Python 3.11 or newer:
