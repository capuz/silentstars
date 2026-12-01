---
repo: "zpj80231/bob-plugin-microsoft-tts"
name: "bob-plugin-microsoft-tts"
description: "Free API-key-free text-to-speech based on Microsoft Azure / Edge TTS [Free - Microsoft Speech Synthesis Bob plugin]"
originalDescription: "基于 Microsoft Azure / Edge TTS 的免 API Key 文字转语音【免费 - 微软语音合成 Bob 插件】"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zpj80231/bob-plugin-microsoft-tts"
homepage: "https://bree.de5.net/znote/views/frontend/bob-plugin-microsoft-tts.html"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
topics: ["bobplugin"]
stars: 11
forks: 2
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-05-25T08:12:01Z"
lastCommitAt: "2026-12-01T09:07:56Z"
lastReleaseAt: "2026-12-01T09:07:59Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 53
maintainers: ["zpj80231", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a28c64bb8c40e1650ad648eb1a910b8ec494224f58d1834f437b874d05be6c34/zpj80231/bob-plugin-microsoft-tts"
---

# Microsoft TTS Bob Plugin

> API-key-free text-to-speech Bob plugin based on Microsoft Azure / Edge TTS

## Features

- **4 synthesis options**: Edge TTS / Azure Cognitive Services / Azure Trial Service / OpenAI-compatible gateway, switchable as needed
- **No keys, no deployment**: Edge TTS uses the Edge browser's WebSocket protocol for free; Azure Cognitive Services dynamically obtains temporary tokens by simulating the Microsoft Translator client signature, with no API key required
- **Automatic chunking for long text**: Text over 1500 characters is split automatically at Chinese and English sentence boundaries.
