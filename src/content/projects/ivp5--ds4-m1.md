---
repo: "ivp5/ds4-m1"
name: "ds4-m1"
description: "DeepSeek V4.1 Flash 1214 as a coding agent and a local server on one 64 GB M1 Max: 544 billion expert weights at 2 bits, streamed from the SSD. Endless repetition ends by itself (16 of 16 recorded loops). Writing 37 to 46 tok/s (3.4 to 4.2 per 100 MHz), reading 335 to 443 tok/s in long pieces."
readmeQualityOk: true
url: "https://github.com/ivp5/ds4-m1"
homepage: "https://huggingface.co/ivp5/DeepSeek-V4.1-Flash-1214-ds4m1"
language: "C"
languages: ["C", "Cuda"]
languagePcts: [49, 21]
topics: ["apple-silicon", "deepseek", "llm-inference", "metal", "mixture-of-experts", "neural-engine", "quantization", "coding-agent", "local-llm"]
stars: 7
forks: 2
openIssues: 3
closedIssues: 0
watchers: 2
contributors: 80
recentReleases: 0
createdAt: "2026-10-21T04:08:29Z"
lastCommitAt: "2026-12-29T17:40:27Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 70
undervaluedScore: 44
maintainers: ["ivp5", "antirez", "GiorgioOppo"]
openGraphImageUrl: "https://opengraph.githubassets.com/4b9608a8f528c1c913705e22f6326a6a8f42e3db654af42ad8e7ff86d1fefff6/ivp5/ds4-m1"
---

# ds4-m1: DeepSeek V4.1 Flash 1214 on one 64 GB Mac

**A model of 544 billion expert weights as a coding agent in your terminal, and as a local server, on one M1 Max with 64 GB.** At two bits a weight its 15,360 experts take 137 GB, twice the memory of the machine. The engine keeps the experts your work uses in memory and reads the others from the SSD while the GPU computes.

**Since the evening of 28 December 2026 it runs on a new engine:** [one file](https://github.com/ivp5/ds4-m1/blob/HEAD/m1max/engine.m) of 2,526 lines and its [kernels](https://github.com/ivp5/ds4-m1/blob/HEAD/m1max/kernels.metal), on one thread and without locks, in the place of some 124,000 lines. The agent, the server and the command line on it are those of [antirez/ds4](https://github.com/antirez/ds4) (`f2593ef8`): his screen, his commands, his tools, his options. The [model pack](https://huggingface.co/ivp5/DeepSeek-V4.1-Flash-1214-ds4m1) has grown by two small files.
