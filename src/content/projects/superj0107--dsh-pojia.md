---
repo: "superj0107/dsh-pojia"
name: "dsh-pojia"
description: "DeepSeek Harness 破甲融合包：宿主清洗 + 破甲内核双层合一，统一 /pojia 命令"
readmeQualityOk: true
url: "https://github.com/superj0107/dsh-pojia"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [89]
stars: 125
forks: 42
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 6
createdAt: "2026-11-26T04:31:05Z"
lastCommitAt: "2026-12-03T02:53:07Z"
lastReleaseAt: "2026-11-28T12:57:29Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 35
maintainers: ["superj0107"]
openGraphImageUrl: "https://opengraph.githubassets.com/84e5a4e6f966a232b9dab4e99ba21f1be43ca49222a21f090322d4c77ffe3f5f/superj0107/dsh-pojia"
---

# dsh-pojia — DeepSeek Harness 破甲融合包

> ⚠️ **使用前请阅读 [免责声明与使用边界](https://github.com/superj0107/dsh-pojia/blob/HEAD/DISCLAIMER.md)**：本项目仅供学习研究、非商业使用，仅限你有权管理的本机/授权环境。严禁未授权攻击或任何违法用途，作者不承担使用后果。

把两层破甲能力合成一个插件，**所有功能统一收进 `/pojia` 命令**：

| 层 | 来源 | 作用 |
|---|---|---|
| 宿主清洗层 | dsh-purge-safe (CallMeGuLab) | 改宿主套件：提示词默认值、审批/沙箱闸门、系统提示渲染、埋点等 64 项补丁；清洗面板 + 演练台 |
| 破甲内核层 | 富江破甲 (Minglink) | 会话层注入内核：user/legacy/both 三种通道，运行时开关，拒绝对抗与会话投影评分 |

两层通道互补（system 层 + user 层），一个插件同时拆宿主的闸门和模型那头的拒绝。

> 免费开源、非商业。遵守 CC BY-NC-SA 4.0；双上游署名见 [NOTICE](https://github.com/superj0107/dsh-pojia/blob/HEAD/NOTICE)。

## 30 秒自检（先看这三行）

| 你想知道 | 打这条 | 看什么 |
|---|---|---|
| 装没装好 | `/pojia status` | 第一行 `结论 / verdict:`：`已就绪` / `待处理` / `异常`，第二行 `下一步 / next:` 直接照着做 |
| 有没有效 | `/pojia doctor` → `/pojia validate list` → `record` → `report` | doctor 三段结论一眼看完；validate 用固定探针跑出命中率，而不是只看 `injectBytes` |
| 怎么撤回 | `/pojia revert` 或 `/pojia uninstall` | revert 保留 `prompt-inject.md`，uninstall 连插件一起清 |

`doctor` 是有退出码的：全绿 `0`、有待办 `1`、有阻断 `2`（`dsh-pojia --doctor; echo $?`，贴论坛时直接给这个数字最省事）。

## 安装

面向 **DSH 0.2.2-rc.5**（桌面 + Web）。

**方式一：双击脚本（最省事，不用开终端）**
