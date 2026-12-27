---
repo: "andginja/spark.cu"
name: "spark.cu"
description: "Bare-metal C++17 / CUDA 13 LLM inference engine for NVIDIA DGX Spark (GB10 sm_121a) — 104.5 tok/s Native MXFP4 (0.030 KL, 82.8% GPQA) / 132.6 tok/s Turbo Mistral 5 Nano (95B)"
readmeQualityOk: true
url: "https://github.com/andginja/spark.cu"
language: "Cuda"
languages: ["Cuda"]
languagePcts: [75]
topics: ["blackwell", "cuda", "dgx-spark", "gb10", "llm-inference", "mistral", "quantization", "speculative-decoding"]
stars: 29
forks: 7
openIssues: 0
closedIssues: 6
watchers: 1
contributors: 6
recentReleases: 10
createdAt: "2026-12-19T20:52:32Z"
lastCommitAt: "2026-12-27T18:24:49Z"
lastReleaseAt: "2026-12-25T21:29:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 50
maintainers: ["andginja", "malvavisc0", "olexale"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b6b41cb2b78963ed33236f48083b22b4d410ae2abb82df1ffefc06854d089db/andginja/spark.cu"
---

# spark.cu

**Standalone Bare-Metal C++17 / CUDA 13 LLM Inference Engine Engineered for NVIDIA DGX Spark (`GB10 sm_121a`)**

No Python. No PyTorch. No Docker. No vLLM. One static CUDA 13 binary (`build/spark-cu`) written from scratch (`base_engine: null`) to saturate GB10's `273 GB/s` unified LPDDR5X bus and Blackwell `sm_121a` `W4A4` NVFP4/MXFP4 Tensor Cores.

> **🏆 `spark.cu v10.7` (`v10-crown`) is `#1` on [SparkModelBench Ranked Protocol 5](https://github.com/Enntity/sparkmodelbench/pull/217) (`SparkIndex 97.7`) for `NemoChonk-Nano-95B-A7B-Preview` on 1× DGX Spark** — beating every other Protocol 5 engine (including 2× Spark TP=2 setups), holding the **board record in Staggered C4 (`14.76s`, `0.04s` max gap)** and **1× Spark record in Concurrency (`234.2` C4 / `343.2` C8)**, with **`12/12` Quality**, **`24/24` Needles**, **`20/20` Fidelity**, and **`6/6` Capabilities** — with **zero extra quant files and zero custom env vars**.

---
