---
repo: "Hugo0/voiceio"
name: "voiceio"
description: "Local, offline voice dictation for Linux & macOS that learns your voice. Runs Cohere Transcribe 2.0, Parakeet-TDT, or Whisper locally (MIT)."
readmeQualityOk: true
url: "https://github.com/Hugo0/voiceio"
homepage: "https://voiceio.dev"
language: "Python"
languages: ["Python"]
languagePcts: [85]
topics: ["asr", "dictation", "gnome", "ibus", "linux", "offline", "parakeet", "privacy", "python", "speech-to-text"]
stars: 38
forks: 6
openIssues: 0
closedIssues: 11
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-03-08T18:29:10Z"
lastCommitAt: "2026-12-11T03:44:47Z"
lastReleaseAt: "2026-04-08T20:44:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 52
maintainers: ["Hugo0", "abalinda", "ackalker"]
openGraphImageUrl: "https://opengraph.githubassets.com/7380271e7737b945eb9daa22e23af9f0d2c3f76eec6191e3385c2de5cf9007b3/Hugo0/voiceio"
discussionCount: 1
promoted: true
postedAt: "2026-11-15T08:37:20.001Z"
---

# voiceio

**Fast, private, local voice dictation for Linux & macOS — that fine-tunes itself on your voice.**

**[Try it in your browser at voiceio.dev](https://voiceio.dev)** — no install, runs locally in the tab.

- **Types into any app.** Press your hotkey, speak, and text streams live into your editor, terminal, or browser (IBus underlined preview on Linux Wayland/X11; native launcher + recording bubble on macOS).
- **State-of-the-art local models.** Choose between:
  - **Cohere Transcribe 2.0 Nano** (`456M`, Apache 2.0) — 14 languages, built-in disfluency cleanup (`clean` mode), **~20× realtime on CPU** (native `bfloat16`), plus Apple Silicon MPS & CUDA.
  - **NVIDIA Parakeet-TDT** (`sherpa-onnx` int8) — ~0.7 s stop-to-text latency with **unlimited proper-noun hotwords** (English v2 + 24 European languages v3).
  - **Whisper** (`faster-whisper`) — universal fallback and `whisper.cpp` GPU server support.
- **Learns your voice & jargon.** Opt in to keep recordings on your own disk, and `voiceio learn` fine-tunes a personal LoRA on your speech (local CPU or GPU) and only switches when it beats your current model on held-out clips.
