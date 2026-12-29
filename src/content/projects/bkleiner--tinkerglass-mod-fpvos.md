---
repo: "bkleiner/tinkerglass-mod-fpvos"
name: "tinkerglass-mod-fpvos"
description: "tinkerglass mod to receive fpvOS / Open8030 on the DJI Goggles 3 Sparrow2 DSP"
readmeQualityOk: true
url: "https://github.com/bkleiner/tinkerglass-mod-fpvos"
language: "C"
languages: ["C", "Python"]
languagePcts: [78, 22]
topics: ["dji-goggles-3", "fpvos", "tinkerglass-mod"]
stars: 22
forks: 7
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-12-17T10:54:55Z"
lastCommitAt: "2026-12-29T12:01:50Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 87
undervaluedScore: 39
maintainers: ["bkleiner", "earlynerd", "apoorv1in"]
openGraphImageUrl: "https://opengraph.githubassets.com/20718dd6b8c1e96167c6b5db34a8b51ed6ac39860e11e35a3d168e48ff19652c/bkleiner/tinkerglass-mod-fpvos"
---

### fpvOS air units on the DJI Goggles 3, with nothing plugged in

The goggles' own radio receives the video. No receiver module, no PC, nothing to solder.

[What works](#what-works) · [Install](#install) · [Fly](#fly) · [Options](#options) · [Known problems](#known-problems) · [Develop](#developing-locally)

---

A [tinkerglass](https://github.com/tinkerglass-org/tinkerglass) mod that receives
[fpvOS](https://github.com/gehee/fpvOS) / [Open8030](https://github.com/gehee/Open8030) digital FPV links.
**FPVOS** becomes one more aircraft in the goggles' Select Aircraft menu.

> **Warning**
>
> **Early alpha.** It has flown a few short flights, with one kind of air unit. The picture can break up or freeze.
> Fly only where losing it does no harm, and never beyond line of sight.
>
> **The goggles transmit on 5.8 GHz during a session**, as the air unit needs their replies. Have an antenna on every port before
> you power them, and keep to the rules for radio where you are.
