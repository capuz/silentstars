---
repo: "mikepapadim/darkroom"
name: "darkroom"
description: "CPU and GPU inference in one JVM: type an idea, get a photograph. FLUX.2 klein 4B with jitNN and TornadoVM on the GPU, a prompt helper with jinfer on the CPU"
readmeQualityOk: true
url: "https://github.com/mikepapadim/darkroom"
homepage: "https://mikepapadim.github.io/java-gpu-ai-demos/"
language: "Java"
languages: ["Java"]
languagePcts: [81]
topics: ["tornadovm", "java", "gpu", "quarkus", "image-generation", "jitnn", "cuda", "flux", "image-editing", "jbang"]
stars: 13
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 2
createdAt: "2026-12-24T17:15:23Z"
lastCommitAt: "2026-12-30T11:08:15Z"
lastReleaseAt: "2026-12-30T11:08:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 51
maintainers: ["mikepapadim", "kotselidis", "oyvindhorneland"]
openGraphImageUrl: "https://opengraph.githubassets.com/0551c0ef63b7f319ce46c1a3c6b766cb82ae10a91340548801b3dde2cc315d4f/mikepapadim/darkroom"
---

# Darkroom: CPU and GPU inference in one JVM

Describe a photograph, and watch it develop: rough and red after a few seconds, sharp and in colour at the end. 1024 x 1024 pixels, painted by Java
on your own GPU.

```bash
jbang darkroom@mikepapadim
```

On Linux or Windows with an NVIDIA GPU of 8 GB, or on a Mac with an Apple chip; [what else it needs](#run-it).

[The video](https://github.com/mikepapadim/darkroom/blob/HEAD/media/java-tornado.mp4), with the waiting at 8 times the speed: four drafts in 23.7 s, a large print of the best in 16.6 s, and "Make it a stormy night with
bright lightning in the sky" in 27.2 s, on an RTX 3070. [An older one](https://github.com/mikepapadim/darkroom/blob/HEAD/media/darkroom.mp4) has a library in a tree and an old fisherman, on the first version of the page.

Four neural networks make a picture in one Java process: three on the GPU, and one on the CPU. No Python, no cloud:
