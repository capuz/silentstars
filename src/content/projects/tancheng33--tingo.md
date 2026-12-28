---
repo: "tancheng33/tingo"
name: "tingo"
description: "Tingo 听过 · Open-source AI meeting notes (Mac / Windows). Local audio-to-text transcription, speaker identification, and recordings are not uploaded. Generate meeting minutes and to-dos offline with Ollama, and click timestamps to replay the meeting transcript. Includes hands-on speech-to-text tests, a speaker identification tutorial, a guide to choosing free meeting minutes software, and an open-source alternative guide to Feishu Minutes. Open-source AI meeting notes for Windows & macOS. Local transcription, speaker diarization, timestamps. Welcome to try the iOS version → https://apps.apple.com/app/id6831226378"
originalDescription: "Tingo 听过 · 开源 AI 会议纪要（Mac / Windows）。本地录音转文字，区分说话人，录音不上传。用 Ollama 离线生成会议纪要和待办，点时间戳回听会议记录。附语音转文字实测、说话人识别教程、免费会议纪要软件选型和飞书妙记开源替代指南。Open-source AI meeting notes for Windows & macOS. Local transcription, speaker diarization, timestamps. 欢迎体验 iOS 版 → https://apps.apple.com/app/id6831226378"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/tancheng33/tingo"
homepage: "https://tancheng33.github.io/tingo/en.html"
language: "Rust"
languages: ["Rust", "Python", "TypeScript"]
languagePcts: [47, 24, 20]
topics: ["chinese", "funasr", "llm", "local-first", "macos", "meeting-minutes", "meeting-notes", "obsidian", "privacy", "rust"]
stars: 68
forks: 10
openIssues: 2
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-03T03:09:06Z"
lastCommitAt: "2026-12-28T13:32:57Z"
lastReleaseAt: "2026-11-06T02:38:26Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 40
maintainers: ["tancheng33"]
openGraphImageUrl: "https://opengraph.githubassets.com/56242f1c88205b87d513ef0cd6ae0eef4b2f58bd10b3708e49725c030300523f/tancheng33/tingo"
---

Tingo records the audio of Zoom, Teams, Google Meet, Tencent Meeting or Feishu calls together with your microphone, transcribes it **on your computer**, tells the speakers apart, and has the LLM of your choice write structured minutes: topics, decisions, action items with owners and due dates, and risks. When the meeting discussed *why* something happened, it also draws a **fishbone diagram whose every branch is bound to the original quotes**.

- **Your audio stays on your computer.** Transcription and speaker diarization run locally. A cloud model receives the transcript when it writes the minutes. For offline minutes, download a local model and use Ollama.
- **Mix English and Chinese in one meeting** with X-ASR zh-en, the default desktop model. Switch to SenseVoice for Japanese, Korean or Cantonese. Tingo resolves relative dates like "next Wednesday" against the meeting date.
- **Every claim has a source.** Each line of the minutes carries a timestamp that jumps to that second of the recording. The fishbone diagram counts how much original speech backs each branch and flags the ones with **no evidence**, so hand-waving is visible at a glance.
