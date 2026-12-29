---
repo: "AlienTekOrigin/Pyroclast"
name: "Pyroclast"
description: "Runs large AI models on one AMD Radeon card, with a page in your browser: NemoChonk Nano 95B, Qwen4 35B-A3B, Muse Glimmer 1.5 30B, Qwen3.8-Flash-Next and DeepSeek V4.1 Flash. Written from scratch in Rust and HIP, with an OpenAI-compatible server. RDNA 3; RDNA 2 and 4 experimental. Windows and Linux."
readmeQualityOk: true
url: "https://github.com/AlienTekOrigin/Pyroclast"
language: "Rust"
languages: ["Rust"]
languagePcts: [71]
stars: 152
forks: 39
openIssues: 11
closedIssues: 56
watchers: 7
contributors: 25
recentReleases: 0
createdAt: "2026-12-20T01:11:35Z"
lastCommitAt: "2026-12-29T17:58:57Z"
status: "newborn"
tags: []
healthScore: 95
undervaluedScore: 30
maintainers: ["AlienTekOrigin", "ppkrol", "sonjek"]
openGraphImageUrl: "https://opengraph.githubassets.com/bafe7cbaeaf654034988b3e13651f0daa2f72dfe50d48c238abf92eda99888b8/AlienTekOrigin/Pyroclast"
---

Pyroclast runs large AI models on your own PC with one AMD Radeon card. It is written from scratch in Rust, with its own GPU code for every
model it supports. You use it on a page in your browser: get a model there, start it, chat, and watch what it does. Chat apps and coding tools connect to it as they would to OpenAI,
except that what you write stays on your computer.

> **Note**
>
> **Testers wanted:** the page on Linux, where it has not been tried yet; [NemoChonk and 8-bit Qwen4 with 32 GB of RAM](https://github.com/AlienTekOrigin/Pyroclast/blob/HEAD/docs/bench-results/2026-12-23-experts-on-ssd/README.md) and an SSD, and
> [4-bit Qwen4 with 32 GB](https://github.com/AlienTekOrigin/Pyroclast/blob/HEAD/docs/bench-results/2026-12-22-table-on-ssd/README.md) and a 12 or 16 GB card, both only measured by limiting a bigger PC ([tell us how it goes](https://github.com/AlienTekOrigin/Pyroclast/issues/29));
> and the [RX 6000 series](https://github.com/AlienTekOrigin/Pyroclast/blob/HEAD/docs/HARDWARE.md#testing-on-an-rx-6000).
