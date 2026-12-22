---
repo: "PipeKnight/toca-race-driver-3"
name: "toca-race-driver-3"
description: "Experimental native recompilation of the PlayStation 2 release of TOCA Race Driver 3."
readmeQualityOk: true
url: "https://github.com/PipeKnight/toca-race-driver-3"
language: "Python"
languages: ["Python"]
languagePcts: [83]
stars: 14
forks: 0
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-22T10:53:34Z"
lastCommitAt: "2026-12-22T10:38:32Z"
lastReleaseAt: "2026-12-03T21:33:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 39
maintainers: ["PipeKnight"]
openGraphImageUrl: "https://opengraph.githubassets.com/d2e4021836f9688252a92a948c03d3822f702a3279e84b2d6186030063b01a05/PipeKnight/toca-race-driver-3"
---

# TOCA Race Driver 3 PS2 recompilation

## Changes in v1.0.20

[Release files](https://github.com/PipeKnight/toca-race-driver-3/releases/tag/v1.0.20)

The Windows launcher tries Vulkan on the next start after a long display stall on automatic Direct3D 12. Fixed render scales now have extra audio reserve for short interruptions. Standard shader warm-up includes 3×. The built-in shader reduces blown highlights on the Clio. Set PS2_TOCA_SOFT_PAINT=0 to restore the previous blend. Some angular reflections remain. Long driver stalls and individual engine sound dropouts are still under investigation.

## Changes in v1.0.19

[Release files](https://github.com/PipeKnight/toca-race-driver-3/releases/tag/v1.0.19)

Choose 6× Ultra or 8× Extreme for higher internal resolution. The new road and mip filtering options help tune texture detail at a distance. The renderer checks GPU limits, warms up shaders and can return to 1× if a high scale fails. Windows setup also checks and repairs cached launcher files. Eligible 6× race scenes use a faster triangle renderer on discrete NVIDIA GPUs on Windows. An optional setting softens bright reflections on cars.
