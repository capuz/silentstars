---
repo: "Ars1027/astrbot_plugin_twitter"
name: "astrbot_plugin_twitter"
description: "A Twitter tweet forwarding plugin based on Nitter / FxTwitter mirror sites, supporting independent subscriptions per session, scheduled pushes, link recognition, merged forwarding, and tweet translation."
originalDescription: "基于 Nitter / FxTwitter 镜像站的 Twitter  推文转发插件，支持多会话独立订阅、定时推送、链接识别、合并转发与推文翻译。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Ars1027/astrbot_plugin_twitter"
language: "Python"
languages: ["Python"]
languagePcts: [88]
stars: 50
forks: 23
openIssues: 1
closedIssues: 21
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2026-04-24T12:32:31Z"
lastCommitAt: "2026-12-05T12:25:39Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 45
maintainers: ["Ars1027", "skyirm", "StuGRua"]
openGraphImageUrl: "https://opengraph.githubassets.com/d527958ec26bd66da4c444296586b612b2a685287c4704c74f66801c546c5293/Ars1027/astrbot_plugin_twitter"
---

# Twitter Tweet Forwarding

Automatically sends tweets from followed X/Twitter accounts to QQ or Telegram chats. It can also parse links and translate tweets in chat, and manage subscriptions through WebUI.

**[Quick Start](#快速开始) · [Demo](#效果展示) · [Platform Differences](#平台差异) · [Commands](#聊天指令) · [Configuration](#配置参考)**

## Demo

QQ supports regular messages and merged forwarding. Telegram sends posts as text, photos, or photo albums. Both can use screenshot mode, which renders the post content as a Twitter-style timeline card.

**Tweet Translation**

**Link Recognition**

**Batch Following**

## Quick Start

1. Place this repository into AstrBot's plugin directory. From that directory, install dependencies in the Python environment AstrBot uses:

   ```bash
   pip install -r requirements.txt
   ```
