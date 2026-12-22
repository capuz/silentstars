---
repo: "TyControls/TyControls"
name: "TyControls"
description: "A Lazarus component library with skin/style support: all controls are fully custom-drawn via BGRABitmap, their appearances are uniformly styled by lightweight CSS text themes (.tycss), delivering pixel-perfect identical UI rendering across Windows, Linux and macOS."
readmeQualityOk: true
url: "https://github.com/TyControls/TyControls"
language: "Pascal"
languages: ["Pascal"]
languagePcts: [98]
stars: 103
forks: 21
openIssues: 1
closedIssues: 644
watchers: 8
contributors: 3
recentReleases: 4
createdAt: "2026-06-20T03:17:44Z"
lastCommitAt: "2026-12-22T12:54:53Z"
lastReleaseAt: "2026-10-07T13:35:58Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 38
maintainers: ["ACTom"]
openGraphImageUrl: "https://opengraph.githubassets.com/72a7a6fe44eadeb6e0d10af1e5c2e9459ffd2e3419907352f0c9c7e6d187e405/TyControls/TyControls"
---

# TyControls

TyControls 是面向 Lazarus 的跨平台控件库，提供 222 个组件。界面控件使用 BGRABitmap 自绘，通过 `.tycss` 主题统一外观，支持 Windows、Linux 和 macOS。

> [English](https://github.com/TyControls/TyControls/blob/HEAD/README.en.md) · [官网](https://tycontrols.github.io/) · [GitHub](https://github.com/TyControls/TyControls) · [更新日志](https://github.com/TyControls/TyControls/blob/HEAD/CHANGELOG.md)

### Modern 桌面应用

| | | |
|---|---|---|
| **mail** 文件夹、邮件列表、阅读窗格<br> | **music** 专辑、播放队列、进度和音量<br> | **files** 文件夹树、多标签、路径导航、预览<br> |
| **message** 会话列表和聊天窗口<br> | **calendar** 周视图和日程<br> | **recipes** 按份数换算用料、分步做法<br> |

`examples/modern/` 下的 10 个桌面应用都用 Modern 密度(`tdModern`)和自己的样式表,都能切亮暗。每个应用每个视图的亮色、暗色截图都在[图库](https://github.com/TyControls/TyControls/blob/HEAD/docs/gallery.md)里。

### 同一个程序,只换一个主题名

| `classic` | `win11` | `material3` |
|---|---|---|
|  |  |  |

三张图是同一个窗口、同一份代码,只改了主题名。主题不只换配色:`classic` 下按钮是立体边框、方角、渐变标题带。全部内置主题的对照见[图库](https://github.com/TyControls/TyControls/blob/HEAD/docs/gallery.md)。

### 亮 / 暗 / 图片主题

| 亮色 | 暗色 | `green`(图片主题) |
|---|---|---|
|  |  |  |

亮暗是同一个主题文件里的两套 `@mode` 取值,可跟随操作系统。`green` 是照片背景加半透明控件的图片主题。
