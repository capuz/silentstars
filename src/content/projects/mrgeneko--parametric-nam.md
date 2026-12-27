---
repo: "mrgeneko/parametric-nam"
name: "parametric-nam"
description: "Toolchain for training parametric NAM models - from a SPICE schematic or real hardware captures"
readmeQualityOk: true
url: "https://github.com/mrgeneko/parametric-nam"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-03T16:35:08Z"
lastCommitAt: "2026-12-27T15:25:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 41
maintainers: ["mrgeneko"]
openGraphImageUrl: "https://opengraph.githubassets.com/7a5b2af27624e7e49de1954f31fab869c12496abd217f040da69802e7c6c9293/mrgeneko/parametric-nam"
---

# parametric-nam

Toolchain for training **parametric** Neural Amp Modeler (NAM) files — `.nam` models whose
knobs respond live to real knob settings, instead of being baked in at training time — from
either a SPICE circuit schematic or a set of real hardware captures. The resulting
`.param.nam` captures a circuit or device's behavior across its **full knob range** —
enabling real-time parametric inference in a compatible real-time host at a fraction of the
CPU cost of live simulation.

Two ways to build the same underlying dataset:
