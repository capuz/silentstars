---
repo: "Wallawalla47/Infernix"
name: "Infernix"
description: "C++/CUDA single-GPU inference engine for leading local AI models on the RTX 5090; grew from NInfer"
readmeQualityOk: true
url: "https://github.com/Wallawalla47/Infernix"
language: "C++"
languages: ["C++", "Cuda"]
languagePcts: [62, 23]
stars: 384
forks: 52
openIssues: 2
closedIssues: 67
watchers: 2
contributors: 34
recentReleases: 10
createdAt: "2026-10-08T23:20:06Z"
lastCommitAt: "2026-12-29T00:11:45Z"
lastReleaseAt: "2026-12-03T02:53:24Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 99
undervaluedScore: 30
maintainers: ["Wallawalla47"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e2bf0c356ba0b33cf39bf394c09a4ac70c87b8fbe509900608dee48f673bdaa/Wallawalla47/Infernix"
fundingLinks: ["GITHUB:https://github.com/Wallawalla47"]
---

Infernix is a C++/CUDA inference engine for running agentic workloads on one NVIDIA RTX 5090. It began as a
fork of [NInfer](https://github.com/Neroued/ninfer) by [Neroued](https://github.com/Neroued) and reads NInfer's
`.ninfer` artifacts as well as its own `.infernix` files.

It runs, newest first: **Muse Glimmer 1.5 30B**, **Mistral 5 Nano 95B**, **Qwen4-35B-A3B**, **Inkling 2 Mini**,
**Qwen3.8-Flash-Next**, **Qwen3.8-27B**, Qwen3.6 and Ornith-1.5-122B ([models and downloads](#models)).

> **AI disclaimer:** everything added since the fork from NInfer, including most of this README, was
> written with AI (mostly Claude Opus 5.5/5.6 and Qwen3.8-27B running on Infernix). It is likely to be
> neither complete nor entirely accurate. This is hobby development.

## At a glance

**The newest models on one RTX 5090, 24-28 December 2026.** The agentic workload replays coding-agent sessions with tool calls. Lower is better
except for speed; bold is the best of its group.
