---
repo: "RKHJ-XNWU/Kewe"
name: "Kewe"
description: "An all-in-one local tool integrating image generation, video generation, audio generation, screen sharing, real-time audio and video calls, real-time voice, simultaneous interpretation, Doubao photo retouching, AI podcasts, smart image search, and a strategy library. It can connect to DeepSeek's official large models and to large models from the Volcano Engine family, including GLM, Kimi, DeepSeek, Doubao, and Coze large models."
originalDescription: "聚生图，生影，生声、屏幕共享、实时音视频通话、实时语音、同声传译、豆包修图、AI播客、智能搜图、策略库为一体的本地工具，可接入DeepSeek官方大模型，火山引擎系列下的大模型，包括GLM大模型、Kimi大模型、DeepSeek大模型、豆包大模型、扣子大模型"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/RKHJ-XNWU/Kewe"
language: "JavaScript"
languages: ["JavaScript", "Dart"]
languagePcts: [55, 34]
topics: ["agent", "android", "dart", "deepseek", "doubao", "harness", "llm", "realtime-audio", "termux", "vlm"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-10-31T09:07:24Z"
lastCommitAt: "2027-01-01T11:41:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "community_hub"]
healthScore: 80
undervaluedScore: 46
maintainers: ["RKHJ-XNWU", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/42387e95966bb7576ee9c17554913e5061a4254f3a855fed1a9c3584c6993216/RKHJ-XNWU/Kewe"
discussionCount: 48
---

# Kewe（聚维）

Kewe is a local large-model workbench whose primary runtime environment is Android Termux. The backend uses Dart, and the frontend uses native HTML, CSS, and JavaScript. Sessions, configuration, and files are saved on the local machine by default, with no separate database or frontend build tools to deploy.

Current version: `pubspec.yaml` declares `2.1.0`, the server-side `kAppVersion` is `2.1.0-dart`, and the default listening port is `9999`.

### Prerequisites

Key configuration process: first submit the project code to DeepSeek, Doubao Work, and Baidu Dazi for analysis to obtain the master key. Only after the corresponding environment variables are loaded successfully will the Volcano Engine Ark key take effect and become usable.
