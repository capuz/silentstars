---
repo: "TaoruiLiu19/dsh-gsv"
name: "dsh-gsv"
description: "Voice and audiobook plugin for DeepSeek Harness (DSH): read replies aloud, or turn text, Markdown, and EPUB into multi-character audiobooks. Supports Edge, local GSV-TTS-Lite, DeepSeek, and OpenAI-compatible speech."
originalDescription: "DeepSeek Harness（DSH）的语音插件与有声书插件：朗读回复，或把文本、Markdown、EPUB 制作成多角色有声书。支持 Edge、本地 GSV-TTS-Lite、DeepSeek 与 OpenAI 兼容语音。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/TaoruiLiu19/dsh-gsv"
homepage: "https://taoruiliu19.github.io/gsv-market/plugin.html"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [51, 43]
topics: ["tts", "voice-presets", "dsh-plugin", "edge-tts", "speech-synthesis", "text-to-speech", "voice-cloning", "ai-voice", "audiobook", "audiobook-generator"]
stars: 11
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-08-25T04:10:16Z"
lastCommitAt: "2026-12-16T09:09:19Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 85
undervaluedScore: 50
maintainers: ["chenyunian83", "TaoruiLiu19", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/40c2840f662b940d746f266d209cdd3be26a05f3b8866105c8de25b4142f67f8/TaoruiLiu19/dsh-gsv"
---

**In DeepSeek Harness (DSH), click once to hear the reply.** Select a passage to listen only to the key points, or have the assistant read aloud as it answers. The floating player supports pause, skip sentence, speed adjustment, and download.

A first install uses Edge cloud speech by default. You can try it online with no API key or graphics card needed. To synthesize locally, switch to GSV and use your own recordings or community voices.

[Quick install](#安装) · [Listen while generating](#日常朗读) · [Online preview](https://taoruiliu19.github.io/gsv-market/) · [User guide](https://github.com/TaoruiLiu19/dsh-gsv/blob/HEAD/GUIDE.md) · [English](https://github.com/TaoruiLiu19/dsh-gsv/blob/HEAD/README_EN.md)

## 安装

The installation package for **5.9.0 stable** is `dsh-gsv-tts-5.9.0.tgz`. If you already have the package, run the matching install command below from the directory containing the file. If you only have the source code, pack it from the project root first.

```bash
pnpm install --frozen-lockfile
pnpm pack
```
