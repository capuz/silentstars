---
repo: "TTAWDTT/oh-bilibili"
name: "oh-bilibili"
description: "An open-source desktop Bilibili client: Tauri 2 + React 19 + Rust, integrating videos, danmaku, feeds, and music"
originalDescription: "开源桌面 B 站客户端：Tauri 2 + React 19 + Rust，视频、弹幕、动态与音乐一体"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/TTAWDTT/oh-bilibili"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [47, 34]
topics: ["bilibili", "desktop-app", "react", "rust", "tauri", "video-player"]
stars: 6
forks: 0
openIssues: 2
closedIssues: 95
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-11-16T03:59:17Z"
lastCommitAt: "2026-12-01T09:09:51Z"
lastReleaseAt: "2026-11-27T03:28:50Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 62
maintainers: ["TTAWDTT"]
openGraphImageUrl: "https://opengraph.githubassets.com/ed2ee4a9d2fb5f64548cf02577fb349bc6be94def454e580a9d25123b3741743/TTAWDTT/oh-bilibili"
---

# oh-bilibili

A third-party Bilibili client for macOS and Windows. Open the home page to browse recommendations, click into a video to watch it and see its danmaku (bullet comments), or check "Dynamic" to see new posts from the UP creators you follow.

| Platform | Installer | How to install |
| --- | --- | --- |
| macOS · Apple chip | [Download v0.1.2 (ZIP)][mac-download] | Unzip, then drag `oh-bilibili.app` into Applications. If the first launch says the developer cannot be verified, see [Apple's opening instructions](https://support.apple.com/zh-cn/102445). |
| Windows · x64 | [Download v0.1.2 (EXE)][win-download] | Double-click to install for the current user. If WebView2 is missing, the installer fetches it over the internet. |

Both v0.1.2 platform builds include the new timeline, narrow-window volume control, and text private messages. The Mac app uses local signing and has not been notarized by Apple. The Windows installer is unsigned. SHA-256 checksums for both installers are in the [release notes][release].
