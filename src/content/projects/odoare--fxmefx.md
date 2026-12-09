---
repo: "odoare/FxmeFX"
name: "FxmeFX"
description: "A collection of classical audio plugins"
readmeQualityOk: true
url: "https://github.com/odoare/FxmeFX"
homepage: "https://fx-mechanics.com"
language: "C++"
languages: ["C++"]
languagePcts: [90]
topics: ["audio-processing", "audio-unit", "clap-plugin", "compressor-plugin", "deesser", "equalizer", "limiter", "reverb", "vst3-plugin"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-05-07T21:12:14Z"
lastCommitAt: "2026-12-09T17:13:15Z"
lastReleaseAt: "2026-10-30T13:21:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 76
undervaluedScore: 58
maintainers: ["odoare"]
openGraphImageUrl: "https://opengraph.githubassets.com/804da3a9b2669fafda284afd25e2af6863de26d91987a8d662f652a2d073a116/odoare/FxmeFX"
---

# FxmeFX

A collection of 19 classical effect plugins by **FX-Mechanics**. Almost everything needed to get started with mixing is here.

This series of plugins is now compatible with the FxmeNet distributed network computing system. Visit [FxmeNet repo](https://github.com/odoare/FxmeNet) for more info.

Each effect is a self-contained DSP class plus a matching GUI component, wrapped
in a minimal `AudioProcessor` / `AudioProcessorEditor` so they can be used both
as standalone plugins (the targets built here) and as building blocks inside
larger projects (the same classes are reused, for example, in the FxmeSampler
drum kits).
