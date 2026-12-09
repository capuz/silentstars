---
repo: "bharvey88/esphome-wled-fx"
name: "esphome-wled-fx"
description: "WLED 16.0.1 LED effect engine ported to ESPHome as an external component"
readmeQualityOk: true
url: "https://github.com/bharvey88/esphome-wled-fx"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [74, 24]
stars: 6
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-09-19T18:28:22Z"
lastCommitAt: "2026-12-09T17:13:46Z"
lastReleaseAt: "2026-10-29T02:01:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 64
maintainers: ["bharvey88"]
openGraphImageUrl: "https://opengraph.githubassets.com/4bc7f8528ba1402ccbb099576598165fbc31696b98436aaf42e987217132d949/bharvey88/esphome-wled-fx"
---

# esphome-wled-fx

The WLED 16.0.1 LED effect engine, ported to ESPHome as an external component.

It runs WLED's effects on an ESPHome device with no WLED firmware, no FastLED and
no Arduino dependency, on plain addressable strips through the light stack and on
matrix panels such as HUB75 through the display stack.

All 214 of WLED's 216 effects are ported, plus the nine WLED-MM exclusives, for
223 registered effects. The two that are not ported, Image and Copy Segment, need
a filesystem and a multi-segment model this component does not have; `BATCHES.md`
records why.
