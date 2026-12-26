---
repo: "NYCU-WinLab/strata-p100-deployment"
name: "strata-p100-deployment"
description: "Strata LLM inference on 4× Tesla P100 with ZFS: Qwen3.8-Flash-Next IQ3_XXS config, systemd ops scripts and benchmarks"
readmeQualityOk: true
url: "https://github.com/NYCU-WinLab/strata-p100-deployment"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [67, 33]
topics: ["benchmark", "cuda", "gguf", "llm-inference", "llm-serving", "mixture-of-experts", "multi-gpu", "nvidia-gpu", "openai-compatible-api", "p100"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-10-17T19:08:28Z"
lastCommitAt: "2026-12-26T20:38:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 48
maintainers: ["thc1006", "Tim7179"]
openGraphImageUrl: "https://opengraph.githubassets.com/b78ff47b042b2f0fb2b63f5812d4fbf75e8e229580db8c69ee63f01ae0b6df9a/NYCU-WinLab/strata-p100-deployment"
---

# Strata on 4× Tesla P100: Qwen3.8-Flash-Next deployment and benchmarks

This repository holds the configuration, operations scripts and measurements of a production service built on [Strata](https://github.com/Niko1221/Strata), an LLM inference engine. The service runs ISTA-DASLab's GSQ-RCO IQ3_S quantization of Qwen3.8-Flash-Next, a mixture-of-experts (MoE) model, on four NVIDIA Tesla P100 16 GB GPUs (Pascal, sm_60). The machine is a VMware VM with a ZFS root file system. The service answers OpenAI-compatible and Anthropic-compatible APIs on `127.0.0.1:8080`, and the members of one lab reach it through their LLM gateway ([decision 0008](https://github.com/NYCU-WinLab/strata-p100-deployment/blob/HEAD/docs/decisions/0008-gateway-through-a-forwarder-on-the-overlay.md)).

The engine splits the model's 48 layers over the four cards, and each token passes them in turn. The cards hold 97% of the experts on 0.2.28 with X3 (`results/v28c-x3-1-arm.txt`), and held 98% of the experts on 0.1.45 in the run the figure shows. The other experts, the per-layer embedding table and the conversations parked between turns are in RAM.
