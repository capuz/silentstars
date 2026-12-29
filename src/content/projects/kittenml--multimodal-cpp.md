---
repo: "KittenML/multimodal.cpp"
name: "multimodal.cpp"
description: "Run speech, transcription, image and video models locally in native C++: one CLI and an OpenAI-compatible server for CPUs, NVIDIA, AMD, Mac, Android and iPhone"
readmeQualityOk: true
url: "https://github.com/KittenML/multimodal.cpp"
homepage: "https://huggingface.co/KittenML/multimodal.cpp-ggufs"
language: "C++"
languages: ["C++"]
languagePcts: [65]
topics: ["asr", "cpp", "cuda", "edge-ai", "ggml", "image-generation", "local-ai", "metal", "on-device", "openai-compatible"]
stars: 61
forks: 9
openIssues: 27
closedIssues: 163
watchers: 0
contributors: 3
recentReleases: 7
createdAt: "2026-12-11T18:32:32Z"
lastCommitAt: "2026-12-29T14:35:08Z"
lastReleaseAt: "2026-12-29T02:07:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 43
maintainers: ["haaziq-sl"]
openGraphImageUrl: "https://opengraph.githubassets.com/70b9200ffaf4d9e0fa515c49024764e077dbf63c92cbf1b5c25e8b71ef846eb5/KittenML/multimodal.cpp"
---

---

Multimodal.cpp is an open-source C++ engine by KittenML that runs text-to-speech, speech-to-text, image generation and video generation models locally. Use it from the command line or as an OpenAI-compatible API server, on CPUs, NVIDIA and AMD GPUs, Apple silicon, Android and iPhone. No Python.

## Features

### Text-to-speech

- **Voice cloning** from a short clip (Qwen3-TTS Base, OmniVoice, BreezeTTS 2, Chatterbox Turbo). Save a voice and use it by name.
- **Preset voices and speed control.** Several voices in one text with `[voice:NAME]`, pauses with `[pause:1s]`.
- **Streaming** as PCM, server-sent events or WebSocket.
- **WAV, MP3, Opus, AAC, FLAC or PCM** output.
- **Pipe text in** from your favourite LLM engine, or any program, to turn its answer into speech: `ollama run llama3.2 "Tell me a joke" | multimodal run kokoro -o joke.wav`. Use [`--play`](https://github.com/KittenML/multimodal.cpp/blob/HEAD/docs/cli.md) instead of `-o joke.wav` to hear it while it is still being written.
