---
repo: "drakulavich/kesha-voice-kit"
name: "kesha-voice-kit"
description: "Kesha listens and talks back: local speech to text and text to speech for agents and scripts, fastest on Apple Silicon."
readmeQualityOk: true
url: "https://github.com/drakulavich/kesha-voice-kit"
homepage: "https://drakulavich.github.io/kesha-voice-kit/"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [57, 41]
topics: ["apple-silicon", "asr", "bun", "coreml", "openclaw", "speech-to-text", "transcription", "rust", "voice", "onnx"]
stars: 86
forks: 9
openIssues: 24
closedIssues: 518
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-04-06T13:24:50Z"
lastCommitAt: "2026-12-22T12:43:47Z"
lastReleaseAt: "2026-04-09T05:47:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 42
maintainers: ["drakulavich", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1202855489/4fb1e31e-c771-4e9c-80d5-adea0e4aaabb"
---

- **Transcribe locally** — [25 languages out of the box](https://github.com/drakulavich/kesha-voice-kit/blob/HEAD/docs/languages.md#speech-to-text), 36 with [GigaAM](https://github.com/drakulavich/kesha-voice-kit/blob/HEAD/docs/languages.md#russian-and-eleven-more-languages) for Russian and eleven more, 41 on a Mac with [Cohere](https://github.com/drakulavich/kesha-voice-kit/blob/HEAD/docs/languages.md#arabic-chinese-japanese-korean-and-vietnamese-apple-silicon) for Arabic, Chinese, Japanese, Korean and Vietnamese; Kesha picks the model by the language it hears
- **Speak back** — text-to-speech in [9 languages](https://github.com/drakulavich/kesha-voice-kit/blob/HEAD/docs/languages.md#text-to-speech) with Kesha's own voices (6 on Linux and Windows), and in the system voices already on a Mac (180+ on a typical one)
- **Plug into agents** — ship voice workflows as CLI commands, an MCP server, an <a href="docs/openclaw.md">OpenClaw</a> skill, a <a href="docs/hermes.md">Hermes</a> agent, or an OpenAI-compatible server for dictation apps such as <a href="docs/serve.md">Orca</a> (`kesha serve`)
- **Small Rust engine** — single ~74 MB binary, no ffmpeg, no Python, no native Node addons
