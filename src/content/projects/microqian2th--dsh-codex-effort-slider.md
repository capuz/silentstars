---
repo: "Microqian2th/dsh-codex-effort-slider"
name: "dsh-codex-effort-slider"
description: "Codex-style reasoning effort slider (DeepSeek Harness plugin): a draggable continuous slider with a gradient stardust effect at higher levels"
originalDescription: "Codex 风格的推理等级滑条（DeepSeek Harness 插件）：可拖动连续滑条 + 高档位渐变星尘特效"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Microqian2th/dsh-codex-effort-slider"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [81]
topics: ["deepseek", "deepseek-ai", "deepseek-harness", "deepseek-v4", "deepseek-plugin", "dsh", "dsh-plugin", "ai", "ai-agents", "codex"]
stars: 294
forks: 18
openIssues: 4
closedIssues: 12
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-04T12:33:41Z"
lastCommitAt: "2026-12-04T19:53:56Z"
lastReleaseAt: "2026-11-16T16:56:17Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 79
undervaluedScore: 29
maintainers: ["Microqian2th", "ThinkofRain1213"]
openGraphImageUrl: "https://opengraph.githubassets.com/adf6385ec0ff7caf9a9551f9ce8135b1c16560c40d624c2c9e473a854dc3d784/Microqian2th/dsh-codex-effort-slider"
---

# DSH 推理等级滑条

Adds a **Codex-style reasoning effort slider** to the DeepSeek Harness model menu. As you drag past different levels, the color and stardust change with the knob, and the level you see is only applied when you release. Right-click to change the color scheme, add particle effects, or switch to a different drag feel.

[在线试玩](https://htmlpreview.github.io/?https://raw.githubusercontent.com/Microqian2th/dsh-codex-effort-slider/main/preview/panel.html) · [下载 v2.0.0](https://github.com/Microqian2th/dsh-codex-effort-slider/releases/tag/v2.0.0) · [安装](#安装) · [右键菜单](#右键菜单)

## 功能演示

| 操作 | 效果 |
| --- | --- |
| **拖动与松手** | 位置、颜色、粒子和当前预览档位一起变化。松手后才应用屏幕上显示的档位。 |
| **选中 Auto** | 点击滑条**上方的「推理等级」行**，在 DSH 档位列表里选 Auto。菜单和模型按钮都显示 Auto，拖动只改变装饰效果，松手后旋钮停在当前位置。 |
| **切回手动** | 在同一个官方列表里选回具体档位，滑条会对齐到所选档位并恢复手动调节。 |

Auto 由模型提供。手动调档时，滑条最右端对应模型提供的最高**手动**档。滑条获得焦点后可用方向键调节，`Home` 和 `End` 到达两端。在 Auto 下，这些按键同样只移动装饰。

## 安装

**DSH Desktop** 打开「设置 → 插件 → 添加插件」，输入 `dsh-codex-effort-slider`。安装后完全退出并重新打开 DSH，再打开会话里支持推理等级的模型菜单。

**Windows ZIP** 到[发行页](https://github.com/Microqian2th/dsh-codex-effort-slider/releases/latest)下载 ZIP，解压到要长期保留的目录，双击 `install.cmd` 后完全退出并重开 DSH。脚本会备份桌面配置，并把插件链接到解压目录。
