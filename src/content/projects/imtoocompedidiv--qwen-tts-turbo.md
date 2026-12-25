---
repo: "Imtoocompedidiv/qwen-tts-turbo"
name: "qwen-tts-turbo"
description: "Streaming Qwen3-TTS server: first audio in 11 ms on an RTX 5090. Fused CUDA kernel by AlpinDale and J. K. Morem, with a barrier deadlock fixed and the service built around it."
readmeQualityOk: true
url: "https://github.com/Imtoocompedidiv/qwen-tts-turbo"
language: "Python"
languages: ["Python", "Cuda"]
languagePcts: [60, 36]
topics: ["cuda", "low-latency", "qwen", "streaming", "text-to-speech"]
stars: 9
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-20T13:11:42Z"
lastCommitAt: "2026-12-25T10:54:00Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 23
maintainers: ["Imtoocompedidiv"]
openGraphImageUrl: "https://opengraph.githubassets.com/a769bda99c5e4b98bd8dbf24f98757edd803077a449fa66c92cf0803e6092b3d/Imtoocompedidiv/qwen-tts-turbo"
---

# Qwen TTS Turbo

A streaming server for [Qwen3-TTS 1.7B](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice). It sends the first playable audio 11 ms after receiving a sentence on an RTX 5090, and 16 ms after on an H100.

The speed starts from a CUDA kernel written by others: [AlpinDale](https://github.com/AlpinDale/qwen_megakernel) fused a whole transformer into one persistent kernel, and [Jayanth Kumar Morem](https://github.com/jayanth-kumar-morem/qwen-megakernel-tts) adapted it to Qwen3-TTS. This repository fixes a deadlock in that kernel and builds the service around it: caches, streaming, supervision, deployment and load tests.
