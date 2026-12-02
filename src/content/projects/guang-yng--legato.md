---
repo: "guang-yng/legato"
name: "legato"
description: "Official codebase for paper \"LEGATO: Large-Scale End-to-End Generalizable Approach to Typeset OMR\"."
readmeQualityOk: true
url: "https://github.com/guang-yng/legato"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 84
forks: 18
openIssues: 1
closedIssues: 7
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2025-06-14T21:59:19Z"
lastCommitAt: "2026-12-01T23:50:43Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 35
maintainers: ["guang-yng"]
openGraphImageUrl: "https://opengraph.githubassets.com/cbb5c02463fe15286a7b685c184ba2b082c714b411f11ec26632262910adaadf/guang-yng/legato"
---

# LEGATO 2: Toward Multimodal Sheet Music Recognition and Understanding

Official repository for the paper:  
**["LEGATO 2: Toward Multimodal Sheet Music Recognition and Understanding"](https://arxiv.org/abs/2607.05769)** — NeurIPS 2026

> Looking for LEGATO, the model from the ICLR 2026 paper
> ["LEGATO: Large-Scale End-to-End Generalizable Approach to Typeset OMR"](https://arxiv.org/abs/2506.19065)?
> Its code and instructions are at [v1.0](https://github.com/guang-yng/legato/tree/v1.0).

Legato 2 is two models that work together. A detector finds the systems on a page, and a
transcriber reads each one in turn, conditioned on the ABC it has already produced for the
systems above it, so the notation stays consistent down the page. Its text-aware tokenizer
also lets it transcribe the text embedded in the score, such as titles, composer names and
annotations.

Both models are released together in one repository, because a change to either one changes the result:

|Model|Link|
|-|-|
|legato-2|[guang-yang/legato-2](https://huggingface.co/guang-yang/legato-2)|

`model.safetensors` is the transcriber and `segmenter.pt` is the YOLO line detector.
