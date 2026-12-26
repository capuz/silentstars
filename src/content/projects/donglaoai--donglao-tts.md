---
repo: "DongLaoAI/donglao-tts"
name: "donglao-tts"
description: "DongLao-TTS, Vietnamese-English TTS with zero-shot voice cloning, bilingual code-switching, and real-time streaming. Achieves 19 ms TTFA, 27.6x real-time speed, and just 87 MiB RAM in GGUF CPU benchmarks. Supports PyTorch, ONNX, and GGUF."
readmeQualityOk: true
url: "https://github.com/DongLaoAI/donglao-tts"
language: "Python"
languages: ["Python"]
languagePcts: [62]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 3
createdAt: "2026-12-17T05:29:03Z"
lastCommitAt: "2026-12-26T11:59:15Z"
lastReleaseAt: "2026-12-22T11:10:20Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 52
maintainers: ["giaptoi11", "hopny98"]
openGraphImageUrl: "https://opengraph.githubassets.com/ee737c20191a546e33eb390af834bdfa19bf457b78017a1d87395ab7238fead3/DongLaoAI/donglao-tts"
---

# DongLao-TTS: Vietnamese-English Text-to-Speech with Zero-Shot Voice Cloning

**DongLao-TTS** is an open-source, lightweight, on-device text-to-speech (TTS) model for **Vietnamese and English**,
with **zero-shot voice cloning** and **Vietnamese-English code-switching** ("Xin chào, let's start the meeting at nine").
Give it a reference clip of about 5 seconds and a text; get speech in that voice, with no retraining.

It is designed for **low-latency CPU inference**: real-time streaming and offline speech synthesis, with no GPU and no PyTorch needed.
The 28.6M-parameter student model runs with PyTorch, ONNX Runtime, or GGUF through a small C++ runtime.

> **Benchmark** (AMD Threadripper 9960X, 4 CPU threads, one sentence at a time): the GGUF q8_0 build reaches a
> **time to first audio (TTFA) of 19 ms**, a real-time factor (RTF) of **0.036** (27.6 times faster than real time) and uses **87 MiB of RAM**;
> the model file is 60 MiB. The ONNX build: 34 ms TTFA, 18.2 times faster than real time, 434 MiB of RAM.
> Conditions, definitions and the command to reproduce: [Performance benchmarks](#performance-benchmarks).
