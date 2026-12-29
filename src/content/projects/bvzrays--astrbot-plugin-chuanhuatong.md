---
repo: "bvzrays/astrbot_plugin_chuanhuatong"
name: "astrbot_plugin_chuanhuatong"
description: "Converts AstrBot's plain-text replies into GalGame-style chat box images with character sprites, supporting emotion variants, multi-layer text, a drag-and-drop WebUI layout, and custom component templates."
originalDescription: "将 AstrBot 的纯文本回复转换成带立绘的 GalGame 风聊天框图片，支持情绪差分、多层文本、拖拽式 WebUI 布局与自定义组件模板。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/bvzrays/astrbot_plugin_chuanhuatong"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [64, 27]
stars: 152
forks: 7
openIssues: 0
closedIssues: 11
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-11-25T08:39:22Z"
lastCommitAt: "2026-12-29T08:05:29Z"
status: "thriving"
tags: []
healthScore: 100
undervaluedScore: 24
maintainers: ["bvzrays"]
openGraphImageUrl: "https://opengraph.githubassets.com/663ff9268b8dc3e18f011b92adc625ae08a148e5398623a5911e67162bfc5992/bvzrays/astrbot_plugin_chuanhuatong"
---

# ✨ 传话筒（astrbot_plugin_chuanhuatong）✨

## Be sure to configure a token when running on a public network! Please give it a star, thanks meow
## ✨ Bug report group: 870543663 ✨
> **Current version: v2.5.0**

Converts AstrBot's plain-text replies into GalGame-style chat box images with character sprites, supporting emotion variants, multi-layer text, a drag-and-drop WebUI layout, and custom component templates.

---

## Use cases

- **Chat beautification**: all replies are uniformly rendered as dialogue box images with character sprites
- **Multiple emotion sprites**: insert tags such as `&happy&` / `&sad&` into the text to automatically switch to the matching emotion sprite.
- **Custom UI layout**: in the WebUI, drag the main text box, character sprites, and multiple text / image / frosted-glass layers to build your own chat box template.

---

## Key features

- **Unified image rendering**
  - Intercepts the bot's text output and converts it to an image before sending; if rendering fails, it automatically falls back to the original text.
  - Supports a rendering character threshold: overly long text automatically reverts to plain text to avoid text overflow.
