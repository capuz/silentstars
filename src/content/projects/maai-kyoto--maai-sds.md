---
repo: "MaAI-Kyoto/MaAI-SDS"
name: "MaAI-SDS"
description: "Real-time spoken dialogue system with MaAI turn-taking, backchannels and nods"
readmeQualityOk: true
url: "https://github.com/MaAI-Kyoto/MaAI-SDS"
language: "Python"
languages: ["Python"]
languagePcts: [87]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-11-19T06:35:57Z"
lastCommitAt: "2026-11-28T12:07:01Z"
lastReleaseAt: "2026-11-19T07:26:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 44
maintainers: ["kazu44ttaka"]
openGraphImageUrl: "https://opengraph.githubassets.com/0f2ac2545da6c29036aac1d25db086b48158bc0fb04d7625d48a89040ac7aa74/MaAI-Kyoto/MaAI-SDS"
---

📄 README: <a href="README.md">English</a> | <a href="README_JP.md">Japanese (日本語)</a>

---

## Overview

MaAI-SDS is a research platform for real-time spoken dialogue. It connects speech recognition (ASR),
a large language model (LLM) and speech synthesis (TTS) as a pipeline, and uses the VAP (Voice Activity Projection)
models of [MaAI](https://github.com/MaAI-Kyoto/MaAI) to predict turn-taking and to generate backchannels and nods.
The system talks through a 3D avatar in [MMDAgent-EX](https://github.com/mmdagent-ex/MMDAgent-EX).

Each module runs as its own process, and engines can be switched from the settings window. Both local open models
and cloud APIs are supported, so recent ASR and TTS models can be compared within the same dialogue system.

> The source code is released under the [MIT License](https://github.com/MaAI-Kyoto/MaAI-SDS/blob/HEAD/LICENSE). The models and libraries it uses are covered by
> their own licenses, some of which are non-commercial only ([THIRD_PARTY_NOTICES.md](https://github.com/MaAI-Kyoto/MaAI-SDS/blob/HEAD/THIRD_PARTY_NOTICES.md)).
