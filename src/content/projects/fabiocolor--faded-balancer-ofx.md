---
repo: "fabiocolor/Faded-Balancer-OFX"
name: "Faded-Balancer-OFX"
description: "Free, open-source OFX plugin for correcting chromogenic dye fading in scanned film, for DaVinci Resolve, Nuke, Natron and other OFX hosts."
readmeQualityOk: true
url: "https://github.com/fabiocolor/Faded-Balancer-OFX"
language: "C++"
languages: ["C++", "C"]
languagePcts: [73, 21]
stars: 7
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 2
createdAt: "2025-08-20T20:01:05Z"
lastCommitAt: "2026-12-16T01:02:58Z"
lastReleaseAt: "2026-12-02T23:17:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 67
undervaluedScore: 52
maintainers: ["fabiocolor"]
openGraphImageUrl: "https://opengraph.githubassets.com/031849775d541f73a41b6b9b04172a2cddbe2b9c040d1ad3c35060890a04edab/fabiocolor/Faded-Balancer-OFX"
fundingLinks: ["KO_FI:https://ko-fi.com/fabiocolor", "CUSTOM:https://paypal.me/fabiocolor"]
---

# Faded Balancer Pro

Free, open-source OFX plugin for restoring faded colour film scans, for DaVinci
Resolve, Nuke, Natron and other OFX hosts. Built for archives, educators and
small restoration projects.

[Full-quality MP4 (1080p, 24 s)](https://github.com/fabiocolor/Faded-Balancer-OFX/blob/HEAD/assets/documentation/demo-1.9.1.mp4)

Colour film from the 1950s–1980s often loses its cyan (and sometimes yellow)
dye over time, leaving a pink or crimson cast. Faded Balancer Pro measures that
dye loss in optical density, pulls blacks, midtones and highlights back to
neutral, and leaves already-balanced prints alone.

Runs on the GPU (Apple Metal, NVIDIA CUDA, and OpenCL for AMD, Intel and
NVIDIA) with a CPU fallback. Every backend produces the same result, so renders
match across machines.

## What's in it

One plugin handles the whole pass:
