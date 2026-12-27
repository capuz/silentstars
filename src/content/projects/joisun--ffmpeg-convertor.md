---
repo: "joisun/ffmpeg-convertor"
name: "ffmpeg-convertor"
description: "A browser-local workbench for converting, trimming, and compressing video. 基于 FFmpeg.wasm 的视频转换压缩的web程序 🎬"
readmeQualityOk: true
url: "https://github.com/joisun/ffmpeg-convertor"
homepage: "https://ffmpeg-convertor.vercel.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
stars: 22
forks: 4
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2024-07-28T11:36:51Z"
lastCommitAt: "2026-12-27T10:35:48Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 65
undervaluedScore: 42
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/8b69b28cfb38ad4e3027a7927f47967c54e6c3d473fd3b0443077da2571fe697/joisun/ffmpeg-convertor"
---

# FFmpeg Converter

[简体中文](https://github.com/joisun/ffmpeg-convertor/blob/HEAD/README-ZH.md)

A browser-local workbench for converting, trimming, and compressing video. Source files never leave your device: all transcoding runs inside a Web Worker with [ffmpeg.wasm](https://ffmpegwasm.netlify.app/).

## Features

- 11 output formats: MP4, WEBM, MOV, MKV, AVI, GIF, WEBP, FLV, MPG, OGV, and WMV
- Desktop zoomable timeline powered by [React Timeline Editor](https://github.com/xzdarcy/react-timeline-editor) (`Space` / `I` / `O` shortcuts) and a dedicated mobile touch range trimmer with 0.1s/0.5s micro-nudging and selection playback
- Resolution (auto-fitted to source width to avoid upscaling), frame rate, rate control, H.264 speed preset, codec-specific quality, loop, and pixel format controls
- Capability-aware parameter linkage: irrelevant controls are hidden, compatible settings are preserved across format switches, and secondary codec knobs are grouped under Advanced settings
- Live-synced copyable native FFmpeg command generation (with `-movflags +faststart` for MP4/MOV)
- Responsive layout: `100vh` split studio on desktop, natural single-column scroll with sticky action bar on…
