---
repo: "ZirekHQ/dengjen"
name: "dengjen"
description: "A cross-platform inference engine for neural TTS models."
readmeQualityOk: true
url: "https://github.com/ZirekHQ/dengjen"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
stars: 18
forks: 6
openIssues: 150
closedIssues: 185
watchers: 0
contributors: 9
recentReleases: 10
createdAt: "2026-08-02T19:36:55Z"
lastCommitAt: "2027-01-02T10:40:03Z"
lastReleaseAt: "2027-01-01T21:44:13Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 91
undervaluedScore: 50
maintainers: ["austek", "renovate[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1320581916/b6cd4b75-21a1-4aa1-bdbe-bdc17dd130b6"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/zirek"]
---

# Dengjen

[Project board](https://github.com/orgs/ZirekHQ/projects/1) — live roadmap and status for this repo's issues.

A cross-platform Rust engine for neural speech models: text to speech and speech recognition.

## Features

* **Models**: [Piper](https://github.com/rhasspy/piper), [Kokoro](https://github.com/hexgrad/kokoro), and [MeloTTS](https://github.com/myshell-ai/MeloTTS) ONNX voices
* **Phonemization**: eSpeak-ng (100+ languages, IPA output) and Arabic diacritization via `libtashkeel`
* **Multi-speaker voices**: select by `speaker_id`
* **Streaming synthesis**: chunked output (`chunk_size`/`chunk_padding`) and a realtime gRPC stream
* **Prosody control**: rate, pitch, and volume via a Rust port of [Sonic](https://github.com/waywardgeek/sonic) in `dengjen-audio-ops`
* **Synthesis modes**: lazy, parallel, and batched, selectable per request; realtime for the voices that support it
* **Speech recognition**: offline Kurmanji recognition in `dengjen-stt`, on [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) with Omnilingual CTC models (300M int8 by default, 1B int8 for higher accuracy, and a v2 build of each; see `dengjen_stt::catalogue`).
