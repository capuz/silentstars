---
repo: "uraniumchonk/vllm-hybrid-mamba-notes"
name: "vllm-hybrid-mamba-notes"
description: "Field notes: vLLM + hybrid Mamba/GDN + MTP + LMCache. Version matrix, symptoms, and the prefix-hit failure mode."
readmeQualityOk: true
url: "https://github.com/uraniumchonk/vllm-hybrid-mamba-notes"
language: "HTML"
languages: ["HTML"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-08-18T19:59:37Z"
lastCommitAt: "2026-11-28T12:09:47Z"
lastReleaseAt: "2026-08-28T14:44:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 23
maintainers: ["uraniumchonk"]
openGraphImageUrl: "https://opengraph.githubassets.com/620f813e0dd26554c6ec6d706e264d425016fa2bc70bd677a315cc232758d71e/uraniumchonk/vllm-hybrid-mamba-notes"
---

# vLLM hybrid Mamba / GDN field notes

Qwen3.8-27B-AWQ-INT4 (hybrid Gated DeltaNet) with a DFlash2 drafter on vLLM + LMCache,
2× RTX 3090, tensor parallel 2. What we run, what we measured, and what broke.
Last updated 2026-11-28.

The patches behind the current stack, with one card per patch and an agent guide for
porting them, are in
[llm-engine-qwen-optimization](https://github.com/uraniumchonk/llm-engine-qwen-optimization).
This repo holds the detailed numbers and the history.
