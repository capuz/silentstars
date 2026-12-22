---
repo: "acchuang/zh-tw-humanizer"
name: "zh-tw-humanizer"
description: "Traditional Chinese (Taiwan) de-AI-flavor skill: 62 AI writing traits, 220 groups of cross-Strait terminology localization, a fact-preservation check (--source), and a 40-case eval comparison (0.994 vs 0.87, 38/40 passed). Traditional Chinese (Taiwan) humanizer for Claude Code / Codex / Cursor, with a measurable no-fabrication check."
originalDescription: "繁體中文（台灣）去 AI 味 skill：62 種 AI 寫作特徵、220 組兩岸用語在地化、事實保留檢查（--source）、40 案例 eval 對照實測（0.994 vs 0.87，38/40 全過）。Traditional Chinese (Taiwan) humanizer for Claude Code / Codex / Cursor, with a measurable no-fabrication check."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/acchuang/zh-tw-humanizer"
homepage: "https://zh-tw-humanizer.oilygold.workers.dev"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [64, 36]
topics: ["agent-skills", "ai-writing", "chinese", "humanizer", "skill", "taiwanese", "traditional-chinese", "writing", "zh-tw", "ai-detection"]
stars: 21
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-05T00:30:52Z"
lastCommitAt: "2026-12-22T08:54:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 48
maintainers: ["acchuang"]
openGraphImageUrl: "https://opengraph.githubassets.com/c46fd4d1ec1d5224acf413dff9a96a95f253d9544763b26adc2c856c166cbfb7/acchuang/zh-tw-humanizer"
---

# zh-tw-humanizer: Taiwanese Chinese De-AI Editing

**English README → [README.en.md](https://github.com/acchuang/zh-tw-humanizer/blob/HEAD/README.en.md)** · **Site → [zh-tw-humanizer.oilygold.workers.dev](https://zh-tw-humanizer.oilygold.workers.dev)**

This is a portable agent skill that removes traces of AI generation from Traditional Chinese text and localizes it into **Taiwanese Mandarin**. Word choices follow Taiwan usage (影片/軟體/網路/資料 instead of 視頻/軟件/網絡; 「數據」 used in the general sense of "data" is replaced with 「資料」, while terms Taiwan also uses, such as 大數據 and 數據顯示, stay as they are). The tone, sentence-final particles, and sentence rhythm are also Taiwanese. It never outputs Simplified Chinese or mainland-style phrasing.

It uses pure Markdown format, so any tool that supports skill instruction formats can run it (Claude Code, OpenCode, pi, Cursor, etc.).
