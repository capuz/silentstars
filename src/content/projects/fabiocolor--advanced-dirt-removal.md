---
repo: "fabiocolor/Advanced-Dirt-Removal"
name: "Advanced-Dirt-Removal"
description: "Free, open-source OFX plugin that removes dust and dirt from film scans, for DaVinci Resolve, Nuke and other OFX hosts."
readmeQualityOk: true
url: "https://github.com/fabiocolor/Advanced-Dirt-Removal"
language: "C++"
languages: ["C++"]
languagePcts: [84]
stars: 23
forks: 3
openIssues: 1
closedIssues: 2
watchers: 2
contributors: 3
recentReleases: 3
createdAt: "2025-08-23T05:04:22Z"
lastCommitAt: "2026-12-16T01:02:57Z"
lastReleaseAt: "2026-12-03T05:37:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 76
undervaluedScore: 58
maintainers: ["fabiocolor"]
openGraphImageUrl: "https://opengraph.githubassets.com/21d670fb4aad83e02ef9a28a6eea4c75db2c5bb591bbc7004701e4860c887c8c/fabiocolor/Advanced-Dirt-Removal"
fundingLinks: ["KO_FI:https://ko-fi.com/fabiocolor", "CUSTOM:https://paypal.me/fabiocolor"]
---

# Advanced Dirt Removal

Free, open-source OFX plugin that removes dust and dirt from film scans, for
DaVinci Resolve, Nuke and other OFX hosts. Built for archives, educators and
small restoration projects.

[Full-quality MP4 (1080p60, 59 s)](https://github.com/fabiocolor/Advanced-Dirt-Removal/blob/HEAD/assets/documentation/demo-2.2.mp4). The
pictures are real 2.2 output; the Resolve control panels and the terminal are
redrawn so they stay readable.

It looks for dirt, dust and sparkle that appear in a single frame and fills
those spots from the neighbouring frames with motion compensation. It masks
damage using real picture from adjacent frames rather than inventing detail, so
damage that stays in place across several frames (like a long scratch or a hair
in the gate) is left alone.

Runs on the GPU (Apple Metal, NVIDIA CUDA, and OpenCL for AMD, Intel and
NVIDIA) with a CPU fallback. Every backend produces the same result, so renders
match across machines.

## What's in it

One effect does everything:
