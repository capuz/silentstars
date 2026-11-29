---
repo: "Yharnam-Hunters/Paleblood"
name: "Paleblood"
description: "A decompilation of Bloodborne (CUSA03173 v1.09) with its own runtime: the game's code rewritten as readable C++, one verified function at a time. The game doesn't run on it yet; 21 functions verified. No game files included."
readmeQualityOk: true
url: "https://github.com/Yharnam-Hunters/Paleblood"
homepage: "https://yharnam-hunters.github.io/byrgenwerth-site/"
language: "Python"
languages: ["Python", "C", "C++"]
languagePcts: [38, 35, 23]
topics: ["bloodborne", "decompilation", "ps4", "reverse-engineering", "source-port"]
stars: 232
forks: 22
openIssues: 46
closedIssues: 183
watchers: 0
contributors: 14
recentReleases: 0
createdAt: "2026-10-07T04:45:21Z"
lastCommitAt: "2026-11-29T11:39:36Z"
status: "newborn"
tags: ["needs_contributors"]
healthScore: 95
undervaluedScore: 28
maintainers: ["ThisIsAkill", "evill33t", "incident201"]
openGraphImageUrl: "https://opengraph.githubassets.com/2911962e8bc6008d70855866a3c5317c05ce58f8c864280158f4a8046ad77650/Yharnam-Hunters/Paleblood"
discussionCount: 4
---

# Paleblood

*Bloodborne, rebuilt as readable code that runs natively on a PC.*

**[Start here](https://github.com/Yharnam-Hunters/Paleblood/issues/31)** ·
**[Documentation](https://yharnam-hunters.github.io/byrgenwerth-site/)** ·
[Discussions](https://github.com/Yharnam-Hunters/Paleblood/discussions) ·
[Contributing](https://github.com/Yharnam-Hunters/Paleblood/blob/HEAD/CONTRIBUTING.md)

## What this is

Paleblood rewrites Bloodborne's code by hand as readable source, one function at a time, and runs
it natively on a PC (Linux; macOS is on the way). Every rewritten function is tested against the
original to prove it behaves the same. It is not an emulator, and it contains no part of the game:
you bring your own copy.

## Status

**The game is not playable yet.** In local test runs it starts up, goes through the title screen,
menus and character creation, and loads the first area, Iosefka's Clinic. With a scripted
controller the hunter walks into the clinic's first beast, dies, and wakes in the Hunter's Dream.
