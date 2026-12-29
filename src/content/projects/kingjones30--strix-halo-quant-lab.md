---
repo: "kingjones30/strix-halo-quant-lab"
name: "strix-halo-quant-lab"
description: "Run large LLMs locally on AMD Ryzen AI Max+ 395 (Strix Halo, gfx1151) with ROCmFP4 4-bit quantization. Measured benchmarks, build and serving recipes, and an index of every published model."
readmeQualityOk: true
url: "https://github.com/kingjones30/strix-halo-quant-lab"
homepage: "https://huggingface.co/kingjones777"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [54, 46]
topics: ["amd", "benchmark", "gfx1151", "gguf", "llama-cpp", "local-llm", "quantization", "rocm", "ryzen-ai", "strix-halo"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-31T18:48:31Z"
lastCommitAt: "2026-12-29T14:37:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 47
maintainers: ["kingjones30"]
openGraphImageUrl: "https://opengraph.githubassets.com/97b2adc7f3eb75e666ea1404d9ecac0f1b874f77daa4795d363ff847efcfddfc/kingjones30/strix-halo-quant-lab"
---

# Strix Halo Quant Lab

**Running large language models locally on AMD Ryzen AI Max+ 395 (Strix Halo) with ROCmFP4 4-bit quantization — measured benchmarks, build recipes, and an index of every published model ([current counts](#published-models)).**

This repository documents **which model architectures actually get faster when quantized to ROCmFP4 on AMD Strix Halo hardware, by how much, and which ones don't.** That was the thing I could not find anywhere when I started.

The ROCmFP4 format is not mine — it comes from the [charlie12345/ROCmFPX](https://github.com/charlie12345/ROCmFPX) fork of llama.cpp. What's here is the measurement work, the build recipes, the architecture ports needed to make specific models load at all, and every published quantization.

Every number below was measured on the same machine with the same binary, a build of the ROCmFPX fork. **Failures are included.**
