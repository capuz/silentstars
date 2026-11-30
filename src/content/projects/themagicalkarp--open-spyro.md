---
repo: "theMagicalKarp/open-spyro"
name: "open-spyro"
description: "Spyro the Dragon (PS1, NTSC, SCUS_942.28) Decompilation"
readmeQualityOk: true
url: "https://github.com/theMagicalKarp/open-spyro"
language: "Assembly"
languages: ["Assembly", "C"]
languagePcts: [76, 23]
topics: ["decompilation", "spyro"]
stars: 11
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-24T13:23:04Z"
lastCommitAt: "2026-11-30T15:21:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 37
maintainers: ["theMagicalKarp"]
openGraphImageUrl: "https://opengraph.githubassets.com/e2f5e50178049904dfeaee4a03ad6412edc8f12e48dcaaa98d31eaade6e780bf/theMagicalKarp/open-spyro"
---

# open-spyro

`open-spyro` is a **decompilation and source port** of
[**Spyro the Dragon**](https://en.wikipedia.org/wiki/Spyro_the_Dragon) _(PS1,
NTSC, `SCUS_942.28`)_. The decompilation is **byte-for-byte matching**: the C in
`src/` rebuilds the original executable, all 37 overlays and `WAD.WAD`
byte-identical. The source port compiles that same C into a native executable
that plays the game from your own disc image.

The current objective is to take that source to **as many platforms as
possible**. The ethos is the same as Doom's: Doom runs on anything because its
engine talks to the machine through a small, well-defined platform layer. We
want the same for Spyro, working toward a clean interface that a new platform
implements _(video, audio, input, storage, timing)_ without touching game code.
