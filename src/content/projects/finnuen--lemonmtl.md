---
repo: "finnuen/LemonMTL"
name: "LemonMTL"
description: "Fully local manga translator for Android: Lemon MTL, based on Koharu, and supports Koharu project (.khr) import/export."
readmeQualityOk: true
url: "https://github.com/finnuen/LemonMTL"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["android", "comic", "inpainting", "jetpack-compose", "koharu", "kotlin", "manga", "manga-translation", "ocr", "onnxruntime"]
stars: 37
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-26T16:07:44Z"
lastCommitAt: "2026-12-27T12:39:48Z"
lastReleaseAt: "2026-12-07T10:46:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 46
maintainers: ["finnuen"]
openGraphImageUrl: "https://opengraph.githubassets.com/55892803cce705f27f8bdab56933a48511d496d8896f137e1ba99a278843ab87/finnuen/LemonMTL"
---

Direct download latest

Android        :  https://github.com/finnuen/LemonMTL/releases/latest/download/LemonMTL.apk

# Lemon MTL for Android

Lemon MTL is a native Android app based on [Koharu](https://koharu.rs), the desktop manga translation editor. The editor, font library and renderer all run on the phone, and translation goes to the provider you choose. No account, companion server or desktop app is needed.

## Runs on modest phones

The smallest models download first, so a fresh install is the lightest and fastest setup.

- **System requirement:** any 64-bit phone on Android 8.0 or newer.
- **Speed:** about **5 s per page** at its fastest with the smallest models. Translation time is extra and depends on the provider you choose.
- **Storage:** about **200 MB** installed — the app (about 107 MB) and the smallest model set (about 37 MB) — plus room for fonts and projects.

## What it does

A page goes through five stages - detection, masking, inpainting, OCR and translation - and a run works through one page at a time across all five, so a chapter finishes page by page.
