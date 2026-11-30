---
repo: "yixin-amore/MinecraftBE-Command-Building-Skill"
name: "MinecraftBE-Command-Building-Skill"
description: "Minecraft Bedrock command & building AI skill"
readmeQualityOk: true
url: "https://github.com/yixin-amore/MinecraftBE-Command-Building-Skill"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["bedrock", "command-blocks", "minecraft", "ai-skill", "building"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-11-08T14:16:52Z"
lastCommitAt: "2026-11-30T14:15:35Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 42
maintainers: ["yixin-amore"]
openGraphImageUrl: "https://opengraph.githubassets.com/214380c4fef4b15b0b62044548b938f26ac36e5478067c3d59513cdfce64c106/yixin-amore/MinecraftBE-Command-Building-Skill"
---

# MinecraftBE Commands & Building — AI Skill

## 结构

```text
SKILL.md                 入口、模式路由、硬规则
references/              核心工程 / 技术 / 建筑 / UI 交付，见 README
scripts/                 旧构建脚本 + MCT 工具入口，见 README
assets/                  证据、目录、模板、FMMBE/NXS 资产，见 README
examples/                完整示例，见 README
tools/                   MCT Node 工具
dependencies/            可选离线依赖
```

详细索引：[references/README.md](https://github.com/yixin-amore/MinecraftBE-Command-Building-Skill/blob/HEAD/references/README.md)

## 技术工程入口（mct/、mct/pv）

本 skill 已融合 MCT 5.0 技术工具链：命令语法查询/解析/模拟、mcstructure/BDX 构建与回读、NXS/FMBE 研究、几何/拓扑验证和整包自检。

```text
python scripts/mct.py list -q <主题>
python scripts/mct.py doctor
python scripts/mct.py run <工具ID> -- <参数>
```

以 `mct/` 或 `mct/pv` 开头时优先使用技术工程模式；`mct/pv` 表示用户已选择预览流程。普通命令、建筑和 UI 仍走原有流程。技术工具需要 Python 3.10+，部分模拟工具需要 Node.js 24+。

一个面向 AI 的 Minecraft 基岩版（Bedrock Edition）技能包：教模型写**基岩版命令**、设计**命令方块链**，并完成**建筑/内饰/奇观**的体素设计与导出。

目标环境：**网易我的世界 1.21.130（协议 898）**。
