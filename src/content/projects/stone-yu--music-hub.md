---
repo: "stone-yu/music-hub"
name: "music-hub"
description: "Aggregates trending playlists and trending songs from major music platforms such as NetEase Cloud Music, QQ Music, Kugou, and Kuwo, matches them against your local Navidrome library, and converts the songs already in your library from online playlists into Navidrome playlists with one click. For songs not yet in the library, it provides a closed loop of download → automatic metadata scraping → organization by artist/album → triggering a library scan, continuously expanding the library's contents."
originalDescription: "聚合网易云、QQ音乐、酷狗、酷我等各大音乐平台的热榜歌单与热榜歌曲，与你本地的 Navidrome 曲库进行比对匹配，一键把网络歌单里已收录的歌曲转成 Navidrome 歌单；对未收录的歌曲提供下载 → 自动刮削元数据 → 按艺术家/专辑整理归档 → 触发曲库扫描的闭环，持续补充曲库内容"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/stone-yu/music-hub"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [68]
stars: 8
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-07-10T03:08:25Z"
lastCommitAt: "2026-12-17T05:32:28Z"
lastReleaseAt: "2026-08-18T02:23:57Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 83
undervaluedScore: 21
maintainers: ["stone-yu", "yueyoue"]
openGraphImageUrl: "https://opengraph.githubassets.com/5e9ac7b812a1a23d04010cf3483def29d54ee2e5d41ef29007f69c2c815c702a/stone-yu/music-hub"
---

# MusicHub

> A music library management and multi-platform music download tool based on Navidrome.
> Search, preview, and download music from across the web, automatically scrape and organize it into your Navidrome library, and generate AI playlists.

---

## Features

- **[Unified homepage search and Xiaomi AI speaker](https://github.com/stone-yu/music-hub/blob/HEAD/docs/xiaoai.md)**: View your personal library and online library together, choose a specific version to play in the web page or push to a speaker, with pause, resume, stop, and volume control. No need to install TrackFerry.
- **Multi-platform search**: NetEase Cloud Music / QQ Music / Kugou / Kuwo / Migu, aggregated search + trending charts from each platform
- **Preview + download**: Online preview at 128k; download supports Hi-Res/lossless/320k/128k quality options
- **Batch download**: Trending songs and trending playlist details support independent checkbox selection and select-all for songs not in the library, with a unified quality selection added to the download queue; songs already in the library are automatically skipped, and checkboxes are kept if submission fails without affecting playlist creation.
