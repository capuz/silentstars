---
repo: "JSchoreels/anki-rwkv"
name: "anki-rwkv"
description: "RWKV training and compression research for Anki, with a reproducible SRS benchmark baseline"
readmeQualityOk: true
url: "https://github.com/JSchoreels/anki-rwkv"
language: "Python"
languages: ["Python"]
languagePcts: [87]
stars: 27
forks: 4
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 8
createdAt: "2026-10-10T21:48:33Z"
lastCommitAt: "2026-12-05T19:39:12Z"
lastReleaseAt: "2026-11-25T12:13:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 37
maintainers: ["JSchoreels"]
openGraphImageUrl: "https://opengraph.githubassets.com/5e804859ca08ec1e9c8c2b8513ca1ba54d0bb583383a6e0416a9c4dc0dba2967/JSchoreels/anki-rwkv"
---

# anki-rwkv

Training and compression research for the RWKV spaced-repetition model used in Anki. This repository contains the RWKV model, preprocessing, CUDA training kernel, trainer, evaluation, and recurrent inference code from [srs-benchmark](https://github.com/open-spaced-repetition/srs-benchmark), with the small supporting subset needed to run that pipeline independently.

The starting point is the original 2,762,884-parameter architecture. Expertium's historical 192,800-parameter iter36 architecture is included separately for matched CPU and CUDA trials. The default baseline remains unchanged; compressed-state deployment is documented as research and is not enabled in these trials.

Today most of the work happens in "the factory" described below: a daily loop that designs, trains, scores and packages families of RWKV memory models for the Anki fork. The sections after it are the project's earlier history (the R01 speed campaign and the first trials) and the reference procedures.
