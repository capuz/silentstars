---
repo: "yuuki-net/FreeToken-Kai"
name: "FreeToken-Kai"
description: "Unofficial FreeToken fork: Flash-Next 125B at 38 tok/s on two RTX 3060s with 2-bit experts, gpt-oss-120b on one; a benchmark tunes your settings. Qwen3.8-Flash-Next, 12 GB, MTP, 250k context, image input, WSL2. Runs on Turing: RTX 2060, RTX 20 series, sm_75."
readmeQualityOk: true
url: "https://github.com/yuuki-net/FreeToken-Kai"
language: "Python"
languages: ["Python"]
languagePcts: [77]
topics: ["freetoken", "moe", "qwen3", "speculative-decoding", "rtx-2060", "nvidia-turing", "gpt-oss", "consumer-gpu", "gpt-oss-120b", "inference-engine"]
stars: 12
forks: 2
openIssues: 0
closedIssues: 6
watchers: 2
contributors: 33
recentReleases: 0
createdAt: "2026-09-06T08:51:52Z"
lastCommitAt: "2026-12-04T19:55:41Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 50
maintainers: ["jason-fxz", "yuuki-net", "ischencheng"]
openGraphImageUrl: "https://opengraph.githubassets.com/c01e034abc96d4e3b961f7ef8d58e41cfb360f2f7ef8f227d58536f20e03ff34/yuuki-net/FreeToken-Kai"
---

# FreeToken Kai (改)

**Large models on the PC you already have, with the settings worked out for you.**

gpt-oss-120b on one RTX 3060 12 GB. A 125B MoE on two of them -- or on one, generating as fast as
on two (19 tok/s) with 128k of context. A 35B MoE on an RTX 2060 6 GB, and at 250k of context on
one 3060. Getting there used to mean learning a dozen `ft serve` flags and
how they trade against each other on your card. Now a benchmark in the browser measures your PC
with the model, tries the settings one at a time, and hands you the fastest as a launch profile.

> An unofficial fork of [FlashML-org/FreeToken](https://github.com/FlashML-org/FreeToken), merged
> with upstream `main` at `6afb15f` (2026-12-04). Not affiliated with, endorsed by, or supported by
> FlashML. The license is unchanged (Apache-2.0).
>
> **Please keep questions and bug reports about this fork in this repository.** The FreeToken
> maintainers have no part in it; do not contact them about anything you find here.
