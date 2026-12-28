---
repo: "Yuntun1020/ClipSoul"
name: "ClipSoul"
description: "A clipboard tool written in C++ with zero dependencies. It currently has the smallest clipboard footprint of those visible, with a single KB-sized exe that uses under 20 MB of memory at startup."
originalDescription: "C++编写的剪贴板工具，零依赖，目前可见剪贴板占用最小，KB级单exe文件启动内存占用20MB以内"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Yuntun1020/ClipSoul"
language: "C++"
languages: ["C++"]
languagePcts: [100]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-25T01:54:57Z"
lastCommitAt: "2026-12-28T13:32:33Z"
lastReleaseAt: "2026-07-13T06:50:03Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 73
undervaluedScore: 36
maintainers: ["Yuntun1020"]
openGraphImageUrl: "https://opengraph.githubassets.com/7cb63fb9033be6d12ae653252f58365e237cd835c2d71808f5545ffb57595473/Yuntun1020/ClipSoul"
discussionCount: 0
---

# ClipSoul

ClipSoul is a native Windows clipboard history tool. Its goals are to be **lightweight, fast, and resident in the background**, and to get past the Windows built-in clipboard history limit of 25 items.

It is implemented in pure C++/Win32 with Direct2D. The single-file exe is under 1 MB and uses almost no memory when idle.

## Features

- **Lightweight**: native C++/Win32 implementation, single exe of about 850 KB, idle memory reclaimed on demand
- **Quick show**: resident in the system tray, `Alt+C` by default to show or hide, a narrow popup in the Win+V style
- **Theme following**: follows the system, light, or dark mode, with a color gradient transition when switching
- **Persistent history**: supports text, links, images, and file history, and long content can be expanded to view
- **Search and organization**: search, filter, favorites grouping, pinning, and notes
- **Batch operations**: multi-select, select all, delete selected, paste selected
- **Continuous paste**: `Ctrl+Alt+V` by default. After pasting, the next item is selected automatically.
