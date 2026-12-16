---
repo: "tancheng33/tingo"
name: "tingo"
description: "Local-first AI meeting notes for Mac: on-device transcription (English, Chinese, Japanese, Korean), speaker diarization, and minutes where every line links back to what was said. Open-source Otter / Granola alternative · 本地 AI 会议纪要，录音不上传"
readmeQualityOk: true
url: "https://github.com/tancheng33/tingo"
homepage: "https://tancheng33.github.io/tingo/en.html"
language: "Rust"
languages: ["Rust", "Python", "TypeScript"]
languagePcts: [46, 25, 20]
topics: ["chinese", "funasr", "llm", "local-first", "macos", "meeting-minutes", "meeting-notes", "obsidian", "privacy", "rust"]
stars: 55
forks: 9
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-03T03:09:06Z"
lastCommitAt: "2026-12-16T02:09:40Z"
lastReleaseAt: "2026-11-06T02:38:26Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 85
undervaluedScore: 38
maintainers: ["tancheng33"]
openGraphImageUrl: "https://opengraph.githubassets.com/c3967a3c3066048608fff26c3ab25accd581d4d70ba7538e9f29383d13db751b/tancheng33/tingo"
---

Tingo records the audio of Zoom, Teams, Google Meet, Tencent Meeting or Feishu calls together with your microphone, transcribes it **on your Mac**, tells the speakers apart, and has the LLM of your choice write structured minutes: topics, decisions, action items with owners and due dates, and risks. When the meeting discussed *why* something happened, it also draws a **fishbone diagram whose every branch is bound to the original quotes**.

- **Audio never leaves your Mac.** Speech recognition and speaker diarization run locally; nothing is uploaded. Minutes can be written by OpenAI, Claude, Gemini, DeepSeek, Qwen, Kimi or any OpenAI-compatible API, or by a local Ollama model, fully offline.
- **Mix English and Chinese in one meeting** with X-ASR zh-en, the default desktop model. Switch to SenseVoice for Japanese, Korean or Cantonese. Tingo resolves relative dates like "next Wednesday" against the meeting date.
- **Every claim has a source.** Each line of the minutes carries a timestamp that jumps to that second of the recording. The fishbone diagram counts how much original speech backs each branch and flags the ones with **no evidence**, so hand-waving is visible at a glance.
