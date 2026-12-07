---
repo: "Ecro/embedeval"
name: "embedeval"
description: "LLM benchmark for embedded firmware development"
readmeQualityOk: true
url: "https://github.com/Ecro/embedeval"
language: "Python"
languages: ["Python"]
languagePcts: [85]
stars: 13
forks: 3
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-23T07:39:04Z"
lastCommitAt: "2026-12-07T12:34:09Z"
lastReleaseAt: "2026-07-19T13:02:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 64
undervaluedScore: 45
maintainers: ["Ecro"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1189315419/d1c09887-cd7d-48ab-b5be-2bbc99197dda"
---

# EmbedEval

**LLM Embedded Domain Knowledge Probe** — Do LLMs actually understand embedded firmware, or do they just pattern-match?

EmbedEval measures whether LLMs possess the **implicit domain knowledge** to write safe embedded C code. It covers Zephyr RTOS, ESP-IDF, STM32 HAL, FreeRTOS, Linux kernel drivers, and Yocto recipes across 267 test cases (219 public + 48 private held-out).

Unlike [HumanEval](https://github.com/openai/human-eval) or [SWE-bench](https://www.swebench.com/) which test general coding, EmbedEval tests knowledge that only embedded engineers would have: interrupt safety, cache coherency, DMA alignment, power management, and real-time constraints — **without telling the LLM what to check**.

[Live leaderboard](https://huggingface.co/spaces/ecro/embedeval) · [Methodology](https://github.com/Ecro/embedeval/blob/main/docs/METHODOLOGY.md) · [Roadmap](https://github.com/Ecro/embedeval/blob/main/ROADMAP.md) · [Contribute](https://github.com/Ecro/embedeval/blob/main/docs/CONTRIBUTING.md)
