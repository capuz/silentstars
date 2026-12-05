---
repo: "JChen-318/GaudiInfer"
name: "GaudiInfer"
description: "A high-performance, high-throughput inference engine purpose-built for Gaudi2."
readmeQualityOk: true
url: "https://github.com/JChen-318/GaudiInfer"
language: "C++"
languages: ["C++", "C"]
languagePcts: [56, 38]
stars: 16
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-11-19T07:29:06Z"
lastCommitAt: "2026-12-05T12:21:47Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 88
undervaluedScore: 26
maintainers: ["JChen-318", "mindoj0"]
openGraphImageUrl: "https://opengraph.githubassets.com/570e9ef3ab84fc27fca92cf8901e2f53def2d270d4ea6303acf23484ff9aadc2/JChen-318/GaudiInfer"
---

# GaudiInfer

**A high-performance native C++ multimodal inference engine purpose-built for Intel® Gaudi®2**

Native C++ on SynapseAI · Direct MME + SRAM · Custom TPC kernels · LLM/VLM · Image & Video Diffusion · Unified Studio WebUI

**English** · [简体中文](https://github.com/JChen-318/GaudiInfer/blob/HEAD/README.zh-CN.md)

---

GaudiInfer (`g2e` in the code) runs native C++ LLM/VLM and multimodal diffusion inference engines on a **single Intel Gaudi2 (96 GiB HBM2E)** card — directly on SynapseAI + custom TPC-C kernels + Direct MME/SRAM execution, with zero PyTorch or Python on the inference path:
