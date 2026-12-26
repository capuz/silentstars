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
stars: 6
forks: 0
openIssues: 42
closedIssues: 142
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-12-11T18:32:32Z"
lastCommitAt: "2026-12-26T20:38:06Z"
lastReleaseAt: "2026-12-25T07:33:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 93
undervaluedScore: 63
maintainers: ["haaziq-sl"]
openGraphImageUrl: "https://opengraph.githubassets.com/f56eda8bfd760bead26b5f88d30a0d015779a6d7187c0b809f91d861a2d155e9/KittenML/multimodal.cpp"
---

---

Multimodal.cpp runs speech synthesis, transcription, image generation and video generation locally in native C++. Run a model from the command line or serve it over an OpenAI-compatible HTTP API.

## Features

**Speech**
- **Voice cloning** from a short clip (Qwen3-TTS Base, OmniVoice, BreezeTTS 2, Chatterbox Turbo). Save a voice and use it by name.
- **Preset voices and speed control.** Several voices in one text with `[voice:NAME]`, pauses with `[pause:1s]`.
- **Streaming** as PCM, server-sent events or WebSocket.
- **WAV, MP3, Opus, AAC, FLAC or PCM** output.
- **Pipe text in:** `echo "Hello" | multimodal run kokoro -o hello.wav`

**Transcription**
- **Live**, from your microphone (`multimodal listen`, Linux, macOS and Windows), over WebSocket or as an [OpenAI Realtime session](https://github.com/KittenML/multimodal.cpp/blob/HEAD/docs/server.md#openai-realtime-transcription).
- **Audio and video files**, several at once, with SRT or WebVTT subtitles from models that give times.
- **Skip silence and noise** with `--set vad=true`.

**Images and video**
- **Make and edit pictures**, up to 10 per request, from text or your own images.
- **Video** from text or a first frame.
