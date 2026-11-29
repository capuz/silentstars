---
repo: "Liangpige/Lyricard"
name: "Lyricard"
description: "A floating Windows lyrics card on the desktop: comes with a template canvas where you drag the layout yourself; presets switch with one click; supports 9 players (SMTC), including Apple Music, NetEase Cloud Music, QQ Music, and Spotify. Zero-dependency single file, hand-written pure WPF UI."
originalDescription: "浮在桌面上的 Windows 歌词卡片：自带模板画板，版式自己拖；预设一键换；支持 Apple Music / 网易云 / QQ 音乐 / Spotify 等 9 家播放器（SMTC）。零依赖单文件，纯 WPF 手写 UI。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Liangpige/Lyricard"
language: "C#"
languages: ["C#"]
languagePcts: [99]
topics: ["apple-music", "csharp", "desktop-widget", "lyrics", "nowplaying", "smtc", "windows", "wpf", "desktop-lyrics", "layout-editor"]
stars: 20
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-23T10:33:24Z"
lastCommitAt: "2026-11-29T12:25:36Z"
lastReleaseAt: "2026-11-26T18:15:06Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 51
maintainers: ["Liangpige"]
openGraphImageUrl: "https://opengraph.githubassets.com/2dd3b7461799eb75fbee2366be18ed5f5cebfcd7f21c3687ba9ea9564249763a/Liangpige/Lyricard"
---

# Lyricard

**A lyrics card floating on your desktop.** It watches Apple Music by default, and also works with NetEase Cloud Music, QQ Music, KuGou, MD3Music, LX Music, Spotify, and 10 other players in total. Whoever is playing gets displayed.

No installation, no administrator rights, no external runtime dependencies: a single exe plus the system's built-in .NET Framework 4.x. Configuration and the lyrics cache are stored in `data\` next to the exe.

---

## Appearance page: ten docking points

v0.4 splits "Appearance" into ten separate pages in the left column: **Canvas / Card / Title / Artist / Lyrics / Progress bar / Buttons / Spectrum / Cover / Presets**. Click an item to switch to its page; the title becomes "Appearance · Canvas". The left column items fade in one by one, and switching pages has a brief fade-in.
