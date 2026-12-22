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
stars: 40
forks: 6
openIssues: 0
closedIssues: 11
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-03-08T18:29:10Z"
lastCommitAt: "2026-12-22T20:16:48Z"
lastReleaseAt: "2026-04-08T20:44:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 52
maintainers: ["Hugo0", "abalinda", "ackalker"]
openGraphImageUrl: "https://opengraph.githubassets.com/bb625dc691b8afd0d035c7a8813f00e80994db4007f284418de18aa47d14c015/Hugo0/voiceio"
discussionCount: 1
postedAt: "2026-11-15T08:37:20.001Z"
---

# voiceio

**Fast, private, local voice dictation for Linux & macOS — that fine-tunes itself on your voice.**

[Try it in your browser at voiceio.dev](https://voiceio.dev) — runs locally in the tab.

- **Types into any app:** press your hotkey, speak, and text streams live (IBus preedit on Linux Wayland/X11; native launcher + recording bubble on macOS).
- **Local models:** Cohere Transcribe 2.0 Nano (14 languages, `clean` mode, ~20× RT on CPU `bf16`, MPS/CUDA), NVIDIA Parakeet-TDT (`sherpa-onnx` int8, unlimited proper-noun hotwords), and Whisper (`faster-whisper` / `whisper.cpp`).
- **Learns your voice & jargon:** opt in to keep recordings locally; `voiceio learn` fine-tunes a personal LoRA and only promotes it when it beats your current model on held-out clips.
- **Private by default:** no account, no cloud, no audio uploads; logs never contain your words.

## Install

```bash
curl -fsSL https://voiceio.dev/install.sh | sh
```

Picks `.deb`, `.rpm`, AUR, or `uv tool`/`pipx`, verifies SHA-256, and runs `voiceio setup` (`--dry-run` to preview).
