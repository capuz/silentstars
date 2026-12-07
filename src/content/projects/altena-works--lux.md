---
repo: "Altena-Works/Lux"
name: "Lux"
description: "Lux (PHOTON-R): Non-destructive hierarchical Transformer retrofit and ultra-long-context inference engine (GGUF & PyTorch)"
originalDescription: "Lux (PHOTON-R): Non-destructive hierarchical Transformer retrofit and ultra-long-context inference engine (GGUF & PyTorch)"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/Altena-Works/Lux"
language: "Python"
languages: ["Python"]
languagePcts: [82]
stars: 14
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-07T02:59:55Z"
lastCommitAt: "2026-12-07T10:35:01Z"
lastReleaseAt: "2026-12-07T10:36:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 30
maintainers: ["4ltena"]
openGraphImageUrl: "https://opengraph.githubassets.com/e9108a292eeb9c324033fee5a5389a8992b48beabcda4d47918e7a42ad92b440/Altena-Works/Lux"
---

# Lux

**v0.5.0** · Python 3.10+ / PyTorch · [Noncommercial No-Fee License 1.2](https://github.com/Altena-Works/Lux/blob/HEAD/LICENSE) · [Changelog](https://github.com/Altena-Works/Lux/blob/HEAD/CHANGELOG.md)

**Lux** (internal engine name **PHOTON-R**) is an inference engine that adds hierarchical KV compression for ultra-long texts, dynamic raw restoration, and fast CUDAGraph decoding to existing pretrained Transformer / GGUF models, while **leaving the base weights completely unmodified (100% frozen)**. Starting from the hierarchical architecture PHOTON (`arXiv:2512.20687`) by Fujitsu and the design of `kmizu/photon-plugin`, it integrates the following mathematical and system mechanisms.
