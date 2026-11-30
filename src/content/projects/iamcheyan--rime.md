---
repo: "iamcheyan/rime"
name: "rime"
description: "This configuration uses only the following two input method schemes: Primary input method: 声笔自然 (sbzr), a Chinese input method based on Shengbi-style encoding; 日语罗马音 (jaroomaji), a Japanese input method in the style of MS-IME (Japanese Romaji)."
originalDescription: "本配置仅使用以下两个输入法方案：  主要输入法  声笔自然 (sbzr)：基于声笔编码的中文输入法 日语罗马音 (jaroomaji)：MS-IME风格的日语输入法"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/iamcheyan/rime"
language: "Lua"
languages: ["Lua"]
languagePcts: [93]
stars: 19
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-12-25T05:04:28Z"
lastCommitAt: "2026-11-30T14:17:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 53
maintainers: ["iamcheyan"]
openGraphImageUrl: "https://opengraph.githubassets.com/c84f24973bcc33f0cf4486618667723103fef0ce75824065a41adef134c887a8/iamcheyan/rime"
---

# Rime 声笔自然 Configuration / Nova Editor

> A Rime input method configuration built around 声笔自然 dual-pinyin (双拼) as its core, supporting mixed Chinese, Japanese, and English input with multi-device sync.
> Paired with the Chrome extension Nova Editor, it closes the loop between dictionary maintenance and input habits across both ends.

---

## Core Features

| Feature | Description |
|------|------|
| **Dual pinyin (sbzr)** | Natural-code dual pinyin with 顶功 stroke input; word and character separation, auto-commit |
| **Full pinyin (sbzr_pinyin)** | Standard full-pinyin scheme using the same word entries; can be switched quickly with dual pinyin |
| **Mixed input (sbzr_mix)** | Chinese, Japanese romaji, and English automatically routed based on input characteristics |
| **Nova Editor** | Chrome extension dictionary editor; virtual rendering supports large files with hundreds of thousands of lines |
| **Dynamic frequency tuning** | Lua script `dynamic_freq.lua` dynamically adjusts user habit weights |
| **Multi-device sync** | Native Rime sync plus extension feedback, forming a word-frequency loop |

---
