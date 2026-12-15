---
repo: "QwenAudio/Qwen-Audio-Jev"
name: "Qwen-Audio-Jev"
description: "Qwen-Audio-Jev turns audio, a natural-language question, and an explicit answer space into a structured decision. A dedicated decision head returns probabilities or a rating in one question-conditioned forward pass, without autoregressive answer generation or free-text answer parsing."
readmeQualityOk: true
url: "https://github.com/QwenAudio/Qwen-Audio-Jev"
homepage: "https://qwenaudio.github.io/qwen-audio-jev/"
language: "Python"
languages: ["Python"]
languagePcts: [89]
topics: ["audio-classification", "audio-language-model", "audio-question-answering", "pytorch", "qwen", "speech-processing", "vllm", "voice-activity-detection"]
stars: 340
forks: 35
openIssues: 2
closedIssues: 1
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-11-29T15:18:00Z"
lastCommitAt: "2026-12-15T09:54:13Z"
lastReleaseAt: "2026-12-07T12:17:57Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 86
undervaluedScore: 27
maintainers: ["LauraGPT"]
openGraphImageUrl: "https://opengraph.githubassets.com/639c58527e6385ce59c61776171a995f0b83cbaef26aae032bff2c53074860c3/QwenAudio/Qwen-Audio-Jev"
---

# Qwen-Audio-Jev

English | [简体中文](https://github.com/QwenAudio/Qwen-Audio-Jev/blob/HEAD/README.zh-CN.md) | [日本語ガイド](https://github.com/QwenAudio/Qwen-Audio-Jev/blob/HEAD/docs/quickstart-ja.md) · [Technical report](https://github.com/QwenAudio/Qwen-Audio-Jev/blob/HEAD/docs/technical_report.pdf)

Give Jev a recording, a question and a set of possible answers. In one forward pass it returns probabilities for the candidates (Choice), the probability of a yes/no proposition (Noul), or a rating on an ordered scale (Score).
