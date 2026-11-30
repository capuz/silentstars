---
repo: "hahadark/WorshipPresenter"
name: "WorshipPresenter"
description: "Integrated broadcast program for church worship order (cue sheet): Bible, hymn lyrics, announcements, titles, and images (sanctuary screen + OBS)"
originalDescription: "교회 예배 순서(큐시트) 통합 송출 프로그램 — 성경·찬양 가사·공지·제목·이미지 (예배당 화면 + OBS)"
descriptionLang: "ko"
readmeQualityOk: true
url: "https://github.com/hahadark/WorshipPresenter"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [92]
stars: 7
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-16T09:21:50Z"
lastCommitAt: "2026-11-30T12:34:29Z"
lastReleaseAt: "2026-10-19T15:22:04Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 60
maintainers: ["hahadark"]
openGraphImageUrl: "https://opengraph.githubassets.com/54042a6274ec2a2b7855fef41c69b05d262f3f17c7b2441f311b6b586d4d520b/hahadark/WorshipPresenter"
---

# WorshipPresenter 2.x (Rust edition)

Source for version 2.x of [WorshipPresenter](https://github.com/hahadark/WorshipPresenter), an integrated broadcast program for church worship order (cue sheet). Starting with 2.0.0 it is the official Windows release, and the current public release is **2.3.0**.

- Control screen: Rust + egui (without Electron)
- Sanctuary monitor: WebView2 output window (`wp-output.exe`). It appears all at once after the first screen is fully drawn.
- OBS: Browser source addresses are the same as in 1.x: `http://127.0.0.1:37528/outputs/main` (sanctuary screen as-is), `/outputs/overlay` (transparent subtitles), and `/outputs/stage` (stage screen). If the port is in use, the next number is used.
- Data: `%APPDATA%\WorshipPresenter-rs\data`. On first launch, 1.x data (`%APPDATA%\WorshipCue\data`) is copied over, and the 1.x originals are not modified.
