---
repo: "ccwssy/ViewMate"
name: "ViewMate"
description: "ViewMate (观影助手) — Emby Chinese and pinyin search enhancement + intro/outro skipping  AI-assisted coding, limited capability"
originalDescription: "观影助手 — Emby 中文、拼音搜索增强 + 片头片尾跳过  AI编程+能力有限"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ccwssy/ViewMate"
language: "C#"
languages: ["C#"]
languagePcts: [97]
stars: 7
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-06-22T10:05:08Z"
lastCommitAt: "2026-12-27T07:46:28Z"
lastReleaseAt: "2026-12-27T07:47:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 42
maintainers: ["ccwssy"]
openGraphImageUrl: "https://opengraph.githubassets.com/9e78bf9c1b0d83453427508dd58126cd1f464d95b00101343964b926008f0dc4/ccwssy/ViewMate"
---

# ViewMate (观影助手)

Emby playback enhancement plugin — **Pinyin search** + **Chinese search** + **Intro/outro skipping** + **Missing episode backfill**.

Compatible with Emby **4.9.5.0 / 4.10.0.9 / 4.10.0.40 / 4.10.1.0/4.10.2.0** (.NET 6.0 / SDK 10 cross-compiled). Dual-DLL deployment (ViewMate.dll ~820KB + TinyPinyin.dll ~40KB).

## Supported Platforms

| Architecture | Status |
|:----:|:----:|
| amd64 (x86_64) | ✅ Primary deployment |
| arm64 | ✅ Supported |
| Windows (amd64) | ✅ Just copy the plugins directory |

## Features

### 1. Pinyin & Chinese Search

By **injecting pinyin and Chinese single-/two-character substring tokens through the FTS5 content table**, no changes to the tokenizer are needed and libsimple.so is not loaded:

```
User searches "gongfu"
  → FTS MATCH:  fts_search9 MATCH 'gongfu'      ✅ (pinyin search)

User searches "金刚"
  → FTS MATCH:  fts_search9 MATCH '金刚'          ✅ (Chinese substring search, v1.2.11.0+)
```
