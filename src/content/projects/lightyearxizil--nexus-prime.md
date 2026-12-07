---
repo: "LightyearXizIl/Nexus-Prime"
name: "Nexus-Prime"
description: "Windows voice and button bridge for the Xiaomi Remote Control 2 Pro: ATVV, VB-CABLE, WinUHid virtual keyboard"
originalDescription: "小米遥控器 2 Pro 的 Windows 语音与按键桥接：ATVV、VB-CABLE、WinUHid 虚拟键盘"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/LightyearXizIl/Nexus-Prime"
homepage: "https://github.com/LightyearXizIl/Nexus-Prime"
language: "Rust"
languages: ["Rust", "Vue"]
languagePcts: [61, 23]
topics: ["rust", "tauri", "voice-input", "vue", "windows", "xiaomi"]
stars: 22
forks: 9
openIssues: 1
closedIssues: 8
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-07-30T02:12:18Z"
lastCommitAt: "2026-12-07T14:05:08Z"
lastReleaseAt: "2026-08-09T08:54:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 50
maintainers: ["LightyearXizIl", "HarLin97", "wufeng0105"]
openGraphImageUrl: "https://opengraph.githubassets.com/a6ac1c7983722c8aa7bcedd2885ac6470360e8aa61d1d460413cf6c0219e585b/LightyearXizIl/Nexus-Prime"
---

A desktop bridge tool for the Xiaomi Remote Control 2 Pro on Windows.<br />
  Turns remote buttons into customizable keyboard shortcuts, and routes ATVV voice into input methods.<br />
  Bluetooth is handled by Windows; audio and HID bridging use the local loopback address.<br />
  The local bridge requires no account or API Key.

## Project Overview

Nexus Prime is a desktop bridge tool for the Xiaomi Remote Control 2 Pro on Windows. It reads remote button presses and ATVV voice data over Bluetooth, converts button presses into customizable keyboard shortcuts, and routes voice to a virtual sound card for use by input methods or other voice software.

| Item | Description |
| --- | --- |
| Current version | [v0.5.9](https://github.com/LightyearXizIl/Nexus-Prime/releases/tag/v0.5.9) |
| Tech stack | Rust · Tauri 2 · Vue 3 · TypeScript |
| Platform | Windows 10 / 11 (64-bit) |
| Communication scope | Windows BLE connection; PCM and HID bridging bound to the local loopback address |
| License | MIT (third-party components are licensed separately) |
