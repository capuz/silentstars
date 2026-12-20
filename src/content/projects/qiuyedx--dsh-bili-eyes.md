---
repo: "QiuYeDx/dsh-bili-eyes"
name: "dsh-bili-eyes"
description: "DeepSeek Harness plugin: lets the model watch Bilibili videos (storyboard images, lines, top comments, and danmaku hot words), search videos, browse B站, and guard comment sections. In group chats, videos are viewed based on who asked for them, and comments can include emoji. Write operations are all off by default and are tiered by who they target."
originalDescription: "DeepSeek Harness 插件：让模型看 B站视频（分镜图 + 台词 + 热评 + 弹幕热词）、搜视频、逛 B站、守评论区；群里按「谁叫的」看视频，评论能带表情；写操作默认全关，按「对谁」分档"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/QiuYeDx/dsh-bili-eyes"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [96]
topics: ["bilibili", "deepseek-harness", "dsh-plugin"]
stars: 11
forks: 3
openIssues: 0
closedIssues: 8
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-10-29T10:52:09Z"
lastCommitAt: "2026-12-20T14:50:58Z"
lastReleaseAt: "2026-11-09T13:03:34Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 75
undervaluedScore: 52
maintainers: ["QiuYeDx"]
openGraphImageUrl: "https://opengraph.githubassets.com/a3cd38d31a37cf293c2441e328f81809d6875b78fc1f455dc6ebf21494530f89/QiuYeDx/dsh-bili-eyes"
---

[Quick Start](#快速开始) · [Docs](https://github.com/QiuYeDx/dsh-bili-eyes/blob/HEAD/docs/README.md) · [Changelog](https://github.com/QiuYeDx/dsh-bili-eyes/blob/HEAD/CHANGELOG.md) · [Feedback](https://github.com/QiuYeDx/dsh-bili-eyes/issues)

## Introduction

dsh-bili-eyes is a DeepSeek Harness (DSH) plugin. Give her a B站 link, and she can see the storyboard images, lines, top comments, and danmaku, then chat about it like a friend who has watched the video. After you log in with a B站 account (a secondary account is recommended), she can also browse B站 on her own, handle your inbox, and, within the scope you allow, like, favorite, comment, and send you private messages.

It suits scenarios like QQ bots where group members share videos, and it also works directly in the DSH window. It works right after installation: no yt-dlp is needed, and ffmpeg can be downloaded with one click on the settings page.

## Features

**Save to computer (0.11.0 dev build)**
