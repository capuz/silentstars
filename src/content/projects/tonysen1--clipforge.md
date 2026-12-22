---
repo: "TonySen1/clipforge"
name: "clipforge"
description: "Drag in a video and cut it losslessly instantly — a Windows desktop video editing tool written in Rust + egui"
originalDescription: "拖入视频，即刻无损剪切 —— Rust + egui 写的 Windows 桌面视频剪辑工具"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/TonySen1/clipforge"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 7
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-13T08:57:59Z"
lastCommitAt: "2026-12-22T20:12:04Z"
lastReleaseAt: "2026-12-07T13:09:06Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 68
undervaluedScore: 33
maintainers: ["TonySen1"]
openGraphImageUrl: "https://opengraph.githubassets.com/c2039020d863f48f2514cb77eff1289ced0983e97c5cf90c30d027ff4bf0da40/TonySen1/clipforge"
---

## Tech Stack

| Layer | Choice |
|---|---|
| Language / Build | Rust 1.85+ (edition 2021, `rust-toolchain.toml` pins stable) |
| GUI | egui / eframe 0.37, wgpu backend |
| Media processing | FFmpeg sidecar CLI (`ffmpeg` + `ffprobe`), does not link `ffmpeg-next` |
| Audio output | cpal 0.18 |
| i18n | rust-i18n 4.2 (YAML strings) |
| System theme | dark-light 3 |
| File dialog | rfd 0.18 |
| Config directory | directories 6 |
| Icons / Packaging | In-house `xtask` (resvg rasterization, NSIS installer, zip portable package) |

## Features

**Import and Preview**
