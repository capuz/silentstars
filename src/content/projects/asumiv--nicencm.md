---
repo: "Asumiv/NiceNCM"
name: "NiceNCM"
description: "A plugin that gives the Windows version of NetEase Cloud Music a Spotify-style interface. It keeps your existing account and playlists, and supports word-by-word lyrics, song comments, and a local listening report."
originalDescription: "给 Windows 版网易云音乐换上 Spotify 风格界面的插件。保留原有账号和歌单，支持逐字歌词、歌曲评论和本地听歌报告。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Asumiv/NiceNCM"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [76]
stars: 18
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-19T08:58:56Z"
lastCommitAt: "2026-12-26T10:28:20Z"
lastReleaseAt: "2026-12-21T08:08:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 36
maintainers: ["Asumiv"]
openGraphImageUrl: "https://opengraph.githubassets.com/7fb2b320bba9f89cebfae598fb7c152cbf958597f48e9e733ae8fdea08bb2379/Asumiv/NiceNCM"
---

# NiceNCM

**Give the Windows version of NetEase Cloud Music a Spotify or Apple Music-style interface.** It keeps your NetEase account, playlists, and playback service, so you can listen to music, read lyrics, and browse comments in the same window, and switch back to the original client at any time.

**v0.15.3** · Windows x64 · Adapted for NetEase Cloud Music `3.1.44.205670` (CEF 91)

[Installation and switching](#安装与切换) · [Playback and lyrics](#播放与歌词) · [Library and comments](#音乐库与评论) · [Listening report](#听歌报告) · [Build from source](#从源码构建) · [Development guide](https://github.com/Asumiv/NiceNCM/blob/HEAD/docs/development.md) · [Changelog](https://github.com/Asumiv/NiceNCM/blob/HEAD/CHANGELOG.md)

## Installation and switching

> **Important**
>
> The installer directly replaces `msimg32.dll` in the NetEase Cloud Music directory, without automatic backup. If another plugin already uses this file, back it up yourself first. Do not replace the same-named file in the Windows system directory.
