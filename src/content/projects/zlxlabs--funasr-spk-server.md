---
repo: "zlxlabs/funasr_spk_server"
name: "funasr_spk_server"
description: "Multi-engine (FunASR / Qwen3) speech transcription and speaker diarization service with a WebSocket API, running on macOS / CUDA. Transcribes audio and video, assigns speaker roles, and automatically merges consecutive utterances from the same person."
originalDescription: "多引擎（FunASR / Qwen3）语音转录 + 说话人识别服务，WebSocket API，macOS / CUDA，支持音视频转写，分角色，自动合并相同人物的话。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zlxlabs/funasr_spk_server"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["personal"]
stars: 21
forks: 2
openIssues: 1
closedIssues: 46
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-07-29T12:35:14Z"
lastCommitAt: "2026-12-29T13:51:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 65
maintainers: ["zj1123581321"]
openGraphImageUrl: "https://opengraph.githubassets.com/01a910ea01a86af21366eea79ddf6190861a21cffe3e46a74cb58a56c4df75d8/zlxlabs/funasr_spk_server"
---

# FunASR SPK Server — Multi-Engine Speech Transcription + Speaker Diarization Service

A multi-engine (FunASR / Qwen3) audio and video transcription server that supports speaker diarization, word-level timestamps, and both JSON and SRT output formats. **The engine and all transcription options are specified per deployment or per request through the `upload_request` field of the WebSocket API.**

> The project codename `funasr_spk_server` comes from the original single-engine (FunASR) implementation, which has since evolved into a multi-engine architecture. **The codename is retained and does not mean that only FunASR is supported.**

🍎 **Mac Studio is the current production target.** Installation entry points are also provided for Linux NVIDIA CUDA, Windows NVIDIA CUDA, and Windows/Linux CPU.
