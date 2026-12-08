---
repo: "drakulavich/kesha-voice-kit"
name: "kesha-voice-kit"
description: "Kesha listens and talks back: local speech to text and text to speech for agents and scripts, fastest on Apple Silicon."
readmeQualityOk: true
url: "https://github.com/drakulavich/kesha-voice-kit"
homepage: "https://drakulavich.github.io/kesha-voice-kit/"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [58, 40]
topics: ["apple-silicon", "asr", "bun", "coreml", "openclaw", "speech-to-text", "transcription", "rust", "voice", "onnx"]
stars: 83
forks: 8
openIssues: 9
closedIssues: 459
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-04-06T13:24:50Z"
lastCommitAt: "2026-12-08T18:03:10Z"
lastReleaseAt: "2026-04-09T05:47:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 41
maintainers: ["drakulavich", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1202855489/dde972fb-6f1e-42f9-9830-38809adc0b2a"
---

- **Transcribe locally** — [25 languages](https://github.com/drakulavich/kesha-voice-kit/blob/HEAD/docs/languages.md#speech-to-text-25), up to ~19x faster than Whisper on Apple Silicon, ~10x on an x86 CPU
- **Speak back** — text-to-speech in [9 languages](https://github.com/drakulavich/kesha-voice-kit/blob/HEAD/docs/languages.md#text-to-speech)
- **Plug into agents** — ship voice workflows as CLI commands, an MCP server, an <a href="docs/openclaw.md">OpenClaw</a> skill, or a <a href="docs/hermes.md">Hermes</a> agent
- **Small Rust engine** — single ~74 MB binary, no ffmpeg, no Python, no native Node addons

## Quick start

Runtime: **[Bun](https://bun.sh)** >= 1.4.0.
