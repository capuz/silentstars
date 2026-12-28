---
repo: "nlp-unibo/mamkit"
name: "mamkit"
description: "Multimodal Argument Mining Toolkit"
readmeQualityOk: true
url: "https://github.com/nlp-unibo/mamkit"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["argument-mining", "multimodal", "tookit"]
stars: 14
forks: 0
openIssues: 3
closedIssues: 19
watchers: 3
contributors: 8
recentReleases: 1
createdAt: "2024-04-12T08:38:15Z"
lastCommitAt: "2026-12-28T16:12:43Z"
lastReleaseAt: "2026-12-28T10:37:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 59
maintainers: ["federicoruggeri", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ed8bdd486455ce5cd96940ba38a47468b6175b40a58961cf6469312a67661126/nlp-unibo/mamkit"
---

# MAMKit

A comprehensive toolkit for multimodal argument mining.

Multimodal argument mining (MAM) studies arguments in speech.
A model reads the transcript of a sentence, its audio, or both, and classifies the sentence or the relation between two sentences.

The corpora that MAMKit ships are political debates with aligned transcripts and recordings.
MAMKit runs the models of the MAMKit paper on four corpora under one configuration system, one training loop, and one set of metrics.
Every experiment of the paper is a registered task, so running an experiment takes one key, and comparing two models is a change of key.
The registered experiments correct the data, the splits, and the metrics of the published ones, so their scores differ from the paper.

MAMKit is built on [Cinnamon](https://nlp.unibo.it/cinnamon/).
Corpora, split strategies, featurizers, models, and metrics are components with registered configurations.
A task names each of them by key.

[Documentation](https://nlp-unibo.github.io/mamkit/) ·
[Tutorials](https://nlp-unibo.github.io/mamkit/tutorials/index.html) ·
[Contributing](https://github.com/nlp-unibo/mamkit/blob/HEAD/CONTRIBUTING.md)
