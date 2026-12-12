---
repo: "Megla123/Scream-P100"
name: "Scream-P100"
description: "😱 Big MoE models on two old Tesla P100s. Qwen4-35B-A3B: 145 tok/s writing, 1,681 reading, 768k, and 4 chats at once at 215 tok/s on q4e, our own engine. Inkling 2 Mini on ink2, also from scratch (97 / 1,031). Flash-Next 125B and Edge0-145B at 512k on a P100 port of Strata's split engine. Exact answers, OpenAI-compatible API."
readmeQualityOk: true
url: "https://github.com/Megla123/Scream-P100"
language: "Cuda"
languages: ["Cuda"]
languagePcts: [65]
topics: ["cuda", "llm-inference", "local-llm", "mixture-of-experts", "pascal", "qwen", "tesla-p100", "gguf", "homelab", "nvidia"]
stars: 113
forks: 31
openIssues: 0
closedIssues: 21
watchers: 3
contributors: 12
recentReleases: 0
createdAt: "2026-11-12T17:32:33Z"
lastCommitAt: "2026-12-12T18:24:06Z"
status: "newborn"
tags: ["funded"]
healthScore: 97
undervaluedScore: 34
maintainers: ["Megla123", "Keoian", "Paul77M"]
openGraphImageUrl: "https://opengraph.githubassets.com/217963419bc4de826b943e616eaf90f6092ac15632a96bac4a64134b13eaf937/Megla123/Scream-P100"
fundingLinks: ["KO_FI:https://ko-fi.com/megla123"]
---

# 😱 Scream P100

**Big MoE models on two retired Tesla P100s. Loud fans, fast tokens.**

[🏁 **Engines at a glance**](#-engines-and-models-at-a-glance) · [🆕 **Qwen4-35B-A3B on q4e**](#-q4e-one-chat-or-several) · [🦑 **Inkling 2 engine**](#-inkling-2-mini-an-engine-of-its-own) · [Quick start](#-quick-start) · [Speed](#-speed) · [Models](#-models) · [2× M40 test build](#-test-build-two-tesla-m40-24-gb) · [Hy4 test build](#-test-build-tencent-hy4-flash) · [How it works](#-how-it-works) · [Full guide](https://github.com/Megla123/Scream-P100/blob/HEAD/docs/GUIDE.md)

## 🏁 Engines and models at a glance

Every number is from one machine: two Tesla P100 16 GB, each on its own PCIe 3.0 x16 link. The figures are tok/s at
temperature 0, one request at a time, with the MTP drafter and prompt lookup on. Each row ran the same kinds of test:

- fresh answers;
- code edits in a Python and a Markdown file;
- one long prompt read at once, 36-39k tokens (Hy4: 14k).
