---
repo: "pepuscz/strix-halo-llm"
name: "strix-halo-llm"
description: "DeepSeek-V4.1-Flash (1M context) and GLM-5.3-Flash on a BOSGAME M5 (Ryzen AI Max+ 395, Radeon 8060S, 128 GiB) with two RX 7900 XTX over OCuLink: pinned Ansible recipes and measured results. Also the M5-only Qwen and DeepSeek setups."
readmeQualityOk: true
url: "https://github.com/pepuscz/strix-halo-llm"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [70, 25]
topics: ["amd-gpu", "ansible", "bosgame-m5", "deepseek-v4-flash", "gguf", "local-llm", "long-context", "rocm", "ryzen-ai-max", "speculative-decoding"]
stars: 42
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-17T21:10:38Z"
lastCommitAt: "2026-12-22T12:48:17Z"
lastReleaseAt: "2026-08-30T19:39:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 27
maintainers: ["pepuscz"]
openGraphImageUrl: "https://opengraph.githubassets.com/369c267c784a3e12c89ca2ef0b13dec7faf2a43e6ddd545a949bb7f2008a3fcf/pepuscz/strix-halo-llm"
---

# Strix Halo LLM

Installable recipes, measured results and pinned sources for five models on a **BOSGAME M5 / Ryzen AI Max+ 395**, three of them with added RX 7900 XTX cards. Speeds are tokens per second: **decode** writes the answer, **prefill** reads the input; **quality** is how many of 10 coding and 20 maths tasks were solved.

## DeepSeek-V4.1-Flash-1017

Runs on the M5 alone, or with one or two [RX 7900 XTX cards](#hardware), and serves one conversation at a time. **Maya DS4 HIP EXL3 2.25 bpw** runs [turboderp's EXL3 quant](https://huggingface.co/turboderp/DeepSeek-V4.1-Flash-1017-exl3) with inputs up to **1M tokens**. With two cards, Maya DS4 HIP EXL3 2.68 bpw runs the larger 2.68 bpw quant of the same repository: closer to the original model, slower (compared below).
