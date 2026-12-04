---
repo: "1zumiii/suzu-ime"
name: "suzu-ime"
description: "Suzu: an open-source local AI Pinyin input method based on Rime, supporting context-aware reranking, smart abbreviated input, AI whole-sentence input, and personalized ranking. Provides standalone Android and macOS clients, supports integrating existing Rime schemes, and input data never leaves the device."
originalDescription: "Suzu：基于 Rime 的开源本地 AI 拼音输入法，支持上下文重排、智能简拼、AI 整句输入与个人化排序。提供 Android 和 macOS 独立客户端，支持接入已有 Rime 方案，输入数据不离开设备。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/1zumiii/suzu-ime"
language: "Kotlin"
languages: ["Kotlin", "C++"]
languagePcts: [47, 21]
topics: ["android", "chinese", "input-method", "llama-cpp", "on-device-ai", "pinyin", "rime", "trime", "ime", "macos"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-19T07:24:15Z"
lastCommitAt: "2026-12-04T20:00:11Z"
lastReleaseAt: "2026-11-27T05:42:48Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 55
maintainers: ["1zumiii"]
openGraphImageUrl: "https://opengraph.githubassets.com/97bb1cd32d1b9ad1d3075cb6abe37a94595dddbca73d5beaee857bac0407861d/1zumiii/suzu-ime"
---

# Suzu IME

Suzu is a local AI Pinyin input method based on Rime. It uses a language model to understand the input context, optimize candidate ranking, complete abbreviated input, and help correct homophones that were selected incorrectly.

The model is designed specifically for input method scenarios, balancing accuracy, inference latency, and resource usage. All inference is performed locally on the device, with no cloud service required, and input content never leaves the device.
