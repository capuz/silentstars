---
repo: "xiaoxuan19911030-commits/LocalMediaManager"
name: "LocalMediaManager"
description: "A modern, local-first desktop media manager for Windows."
readmeQualityOk: true
url: "https://github.com/xiaoxuan19911030-commits/LocalMediaManager"
language: "C#"
languages: ["C#", "TypeScript"]
languagePcts: [69, 22]
stars: 209
forks: 14
openIssues: 4
closedIssues: 9
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-07-15T14:54:51Z"
lastCommitAt: "2026-12-16T14:41:39Z"
lastReleaseAt: "2026-12-14T09:17:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 84
undervaluedScore: 30
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/f018deab8c4ba5c2b11c58bd0c4fd8e9d06ad728dfaa73ecaee8e3c39db2fb22/xiaoxuan19911030-commits/LocalMediaManager"
---

---

## 核心特性

**Local Media Manager（LMM）** 采用统一的 **.NET 8 核心服务 + React 19 / Material UI 前端 + SQLite** 架构，无论单机使用还是家庭 NAS 多端联动，都能获得完全一致的功能与数据体验：

| 模块 | 能力亮点 |
|---|---|
| 🎬 **多类型媒体库** | 支持 **标准影片库**（识别番号自动刮削；「自动归档影片」默认关闭，**不移动原片**，资源按 Emby / Jellyfin / Kodi / 飞牛影视规范命名）、**普通媒体库**（散片 / 自拍直接平铺）与 **文件夹媒体库**（按主题 / 人物目录折叠为电视剧式合集卡，支持分季筛选与自定义封面）。 |
| 🏷️ **身份不丢失** | 跨库唯一的影片身份（`Movie` + 多 `MediaFile` 副本）：**重命名、换目录、跨库总扫描**均可自动重链指纹，**评分、收藏、标签、演员与播放记录完整保留**；演员页提供沉浸式卡片与收藏，支持全库合并重复演员，合并结果在重新同步 / NFO 导入时不会复活并严格防短昵称、共享别名误绑。 |
| 🔎 **灵活刮削生态** | 内置直连 **JavBus**（支持镜像测速），并支持应用内一键部署独立刮削容器：**飞牛 NAS** 与 **Windows 本机** 均可一键部署 [Amane](https://github.com/sqzw-x/amane) + [MetaTube](https://github.com/metatube-community/metatube-sdk-go)（`lmm-scraper` 项目，不捆绑主程序、自动回填地址与 Token）。 |
| 🖼️ **截图、GIF 与查重** | 支持 **FFmpeg 智能截图池、预览图与动态 GIF 封面**；悬浮播放器可一键截取 **3 / 5 / 8 秒 720p 高清 GIF** 并加入详情页图库；重复影片支持**番号 / 路径 / Hash 规则查重 + 画面视觉查重**；可选本地 **ONNX / YuNet** 人物识别。 |
| 🤖 **AI 智能助手（可选）** | 侧边栏可配置 **OpenAI / Gemini 兼容 API**，支持思考程度、Token 用量与耗时统计；用于生僻番号两轮深度补全（短番号防电商误抓）、标题 / 简介纯中文翻译、AI 辅助缩短命名、高置信度重复演员复核与演员简介 / 别名补全。不配置 API 时不会上传任何内容。 |
