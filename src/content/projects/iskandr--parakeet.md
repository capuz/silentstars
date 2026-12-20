---
repo: "iskandr/parakeet"
name: "parakeet"
description: "Runtime compiler for numerical Python"
readmeQualityOk: true
url: "https://github.com/iskandr/parakeet"
homepage: "https://rubinsteyn.com/parakeet/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 236
forks: 12
openIssues: 20
closedIssues: 245
watchers: 10
contributors: 5
recentReleases: 1
createdAt: "2012-09-20T16:54:18Z"
lastCommitAt: "2026-12-20T14:56:36Z"
lastReleaseAt: "2026-11-24T19:05:40Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 98
undervaluedScore: 43
maintainers: ["iskandr"]
openGraphImageUrl: "https://opengraph.githubassets.com/1fbb24c9256113610ebebc315a5929e61c6257a9bca7ec495dff2de186482c81/iskandr/parakeet"
---

Parakeet
====

Parakeet is a runtime compiler for an array-oriented subset of Python. It
generates a native specialization of a function for each distinct set of input
types, fuses and tiles array operations algebraically before lowering them to
loops, and runs those loops across CPU cores or on Apple Metal and NVIDIA CUDA
GPUs.

The compiler started as a research project at New York University, first
presented in a 2012 paper at the USENIX Workshop on Hot Topics in Parallelism
([*Parakeet: A Just-In-Time Parallel Accelerator for Python*](https://www.usenix.org/conference/hotpar12/workshop-program/presentation/rubinsteyn),
HotPar '12) and in [PyData '13 talks](https://vimeo.com/73895275), and later
formalized in the NYU PhD theses of
[Eric Hielscher (2013)](https://cs.nyu.edu/media/publications/eric_h.pdf) and
[Alex Rubinsteyn (2014)](https://cs.nyu.edu/media/publications/rubinsteyn_alex.pdf).
