---
repo: "AMD-Ecosystem/moat"
name: "moat"
description: "Porting popular CUDA projects to ROCm/HIP, one repository at a time. Driven by Claude."
readmeQualityOk: true
url: "https://github.com/AMD-Ecosystem/moat"
language: "Python"
languages: ["Python"]
languagePcts: [94]
stars: 6
forks: 4
openIssues: 5
closedIssues: 3
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-08-06T06:48:06Z"
lastCommitAt: "2026-12-04T20:24:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 55
maintainers: ["jeffdaily", "rominf", "AMD-melliott"]
openGraphImageUrl: "https://opengraph.githubassets.com/bc36b5336f5436a132d5456864508cf2303c0770f26278de5fe1ac6e23f87e18/AMD-Ecosystem/moat"
---

# MOAT: Migration Orchestration via Automated Translation

MOAT ports popular CUDA GitHub projects to ROCm/HIP, one repo at a time. Coverage is expressed as gates -- wave64, wave32, windows -- so a port is proven once each gate has an architecture that validated it on real hardware. It is driven by AI coding agents running through either Claude Code or Codex: intake screens a candidate, a planner analyses it, a porter applies the change on a fork in the AMD-Ecosystem org, a reviewer checks it, and a validator runs the real tests on AMD GPUs. Submitting the result upstream, and everything that follows with a maintainer, stays with a person. This repo is the control plane; it tracks progress and holds the porting knowledge in the `cuda-to-rocm` skill.

Prefer pictures? [VISUAL.md](https://github.com/AMD-Ecosystem/moat/blob/HEAD/VISUAL.md) walks through all of this in twelve diagrams.
