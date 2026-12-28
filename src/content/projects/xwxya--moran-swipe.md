---
repo: "xwxYa/moran-swipe"
name: "moran-swipe"
description: "On-device swipe input system for Moran"
originalDescription: "面向魔然的端侧滑动输入系统"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xwxYa/moran-swipe"
language: "Python"
languages: ["Python", "Kotlin"]
languagePcts: [60, 30]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-07T05:17:16Z"
lastCommitAt: "2026-12-28T14:25:52Z"
lastReleaseAt: "2026-12-28T14:28:37Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 77
undervaluedScore: 31
maintainers: ["xwxYa"]
openGraphImageUrl: "https://opengraph.githubassets.com/6bf8f979e7e95a9d7d1b6ff447b1d47cdb09639b2a6d2e4896abc4a011aadf8d/xwxYa/moran-swipe"
---

# moran-swipe

An offline swipe input method with single-tap correction for Rime's Moran schema, built on Fcitx5-Android. The dictionary, ONNX model, and input method frontend are decoupled: updating the dictionary or swapping the model only requires pushing `moran_trie.bin` / `model.onnx` to the phone, with no APK rebuild.

## Features

- Offline bilingual swipe: ships with a `2.08 MB` `v7` time-hourglass model. Chinese uses Moran's prefix trie (276k codes, all two-character words, 95k abbreviations, native fly keys) plus an open double-pinyin secondary track driven by syllable bigram transitions. It does not alter native Rime word order, and after a swipe you can tap a 1-position auxiliary code directly. English mode lazily loads the `3.62 MB` AOSP 65k-word English trie on demand, with a free-spelling secondary track. It supports frameless top-bar multi-candidate replacement, linked capitalization, and backspace that undoes a whole word.
- Center top-bar preview and cancel-on-exit: while swiping, the current candidate is shown in the center of the top bar; releasing the finger outside the letter area cancels. Long-pressing the symbol menu locks it automatically.
