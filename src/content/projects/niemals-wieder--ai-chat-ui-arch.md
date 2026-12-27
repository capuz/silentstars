---
repo: "niemals-wieder/ai-chat-ui-arch"
name: "ai-chat-ui-arch"
description: "A pluggable desktop AI chat UI framework: 800x450 stage, image-based text rendering, borderless window, save/load and replay. The repository contains only code; assets are to be integrated by the user."
originalDescription: "可插拔的桌面 AI 聊天界面框架：800x450 舞台、图片化文字渲染、无边框窗口、存档/回想。仓库只含代码，资源由使用者自行接入。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/niemals-wieder/ai-chat-ui-arch"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [73, 22]
topics: ["pywebview", "tts", "desktop-app", "webview2", "ai-chat", "chat-ui", "python", "ui-framework"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-10-30T23:07:11Z"
lastCommitAt: "2026-12-27T10:35:51Z"
lastReleaseAt: "2026-12-18T01:30:37Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 47
maintainers: ["niemals-wieder"]
openGraphImageUrl: "https://opengraph.githubassets.com/0677227de1a542d71e93d73e8793756c14975436523b3c9383ca0731c4308d18/niemals-wieder/ai-chat-ui-arch"
---

> ## 📌 结构简介
>
> [`other/docs/架构/00_总览.md`](https://github.com/niemals-wieder/ai-chat-ui-arch/blob/HEAD/other/docs/架构/00_总览.md)：架构地图（总览 + 7 个层级文档，另有数据流与拆分计划附页），
> 每个文件的层级 / 职责 / 依赖见
> [`other/docs/架构/映射表.md`](https://github.com/niemals-wieder/ai-chat-ui-arch/blob/HEAD/other/docs/架构/映射表.md)。
> 怎么跑、怎么自测、怎么打包见 [`other/docs/架构/06_工具自测与发布.md`](https://github.com/niemals-wieder/ai-chat-ui-arch/blob/HEAD/other/docs/架构/06_工具自测与发布.md)。

---

> # ⚠️ 本项目由 AI 制作
>
> 包括但不限于：界面像素级对齐、字体 / 字模机制、电子小说回放与逐句演出、
> 语音与翻译服务对接、记忆 / 检索 / 多角色、全部文档。
>
> 人类在这个项目里的角色是：**提需求、提供素材、定产品取舍、测试验收、判断效果、拍板发布**。
> 没有人工编写过代码，也没有逐行代码审查。

---

# 这是一个桌面对话程序

一个 **WebView2 桌面对话 / 回放程序**：聊天对话 + 电子小说（视觉小说）回放，带界面、立绘、场景 CG、BGM、日文语音与中文字幕；还有实验性的多角色同场 / 导演、角色包、回放中存读档与逐句匹配调试。

> **非官方、非商业、个人技术验证项目。**
> 本仓库**只包含程序源代码、工具脚本与文档**：不含任何游戏素材（界面贴图、立绘、CG、BGM、语音、字体等）与模型权重；`other/docs/img/` 下只有 12 张程序界面截图，`program/tools/归档/` 里是归档的工具文件。
