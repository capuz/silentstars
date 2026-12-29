---
repo: "augustusu962995/moyun-notes"
name: "moyun-notes"
description: "InkNote (墨云笔记): a free-form OneNote-style canvas combined with high-fidelity Excel-style tables, as a local-first note-taking app for Windows and Android. Supports Jianguoyun WebDAV and Tencent Cloud COS sync, with optional end-to-end encryption."
originalDescription: "墨云笔记 InkNote：OneNote 式自由画布 + Excel 表格高保真的本地优先笔记软件（Windows / Android），支持坚果云 WebDAV / 腾讯云 COS 同步与可选端到端加密"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/augustusu962995/moyun-notes"
homepage: "https://gitee.com/one1eno/inknote/releases"
language: "JavaScript"
languages: ["JavaScript", "Rust"]
languagePcts: [48, 23]
stars: 10
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-12-17T15:19:01Z"
lastCommitAt: "2026-12-29T14:37:20Z"
lastReleaseAt: "2026-12-17T15:53:34Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 45
maintainers: ["augustusu962995"]
openGraphImageUrl: "https://opengraph.githubassets.com/2d93226386a9ff68b8844bed784859f68d1c6bd20f6c864505eed452fcedd3a4/augustusu962995/moyun-notes"
---

# 墨云笔记 InkNote (Rust + Tauri 2)

A free and open-source alternative to OneNote (Windows + Android, local-first, about 16MB). It is a native desktop and Android note-taking app that merges a **OneNote-style free-form canvas and Excel-style tables** into one. **Rust handles storage, table parsing, cloud sync, AI interfaces, and updates. The frontend (native HTML/CSS/JS, no bundler) handles free-form canvas rendering and interaction.** The Windows build is a standalone `.exe`, and the Android build is an APK. Data stays on the local device by default. Optional multi-device merge sync via Tencent Cloud COS or Jianguoyun WebDAV can be turned on.

> Note: The `OneNote x64 zh-cn .exe` attachment is Microsoft OneNote's online installer (a 7.5 MB bootstrapper), not a decompilable application. For that reason, this project was **re-implemented from the functional specification in the manual**, not reverse-engineered from the original program.

> Video introduction (Bilibili): [墨云笔记演示视频 · 16MB 的开源 OneNote 平替](https://www.bilibili.com/video/BV1YPSczAEqc)
