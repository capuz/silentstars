---
repo: "thaumcraft-port/thaumcraft-addons"
name: "thaumcraft-addons"
description: "All Thaumcraft addons and expansions for modern minecraft"
readmeQualityOk: true
url: "https://github.com/thaumcraft-port/thaumcraft-addons"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-10-13T17:09:42Z"
lastCommitAt: "2026-12-26T20:37:55Z"
lastReleaseAt: "2026-10-13T17:22:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 29
maintainers: ["TansuoTro", "Aya-Net"]
openGraphImageUrl: "https://opengraph.githubassets.com/a328d6d62635e665d589e4237f50541e8586d2f7d6c4878214656b9595c22453/thaumcraft-port/thaumcraft-addons"
---

# Thaumcraft 4R 附属模组分发仓库

**Thaumcraft 4 Reconstructed (TC4R) 附属 / 联动模组的二进制分发与索引**

[下载](#-下载) · [模组介绍](#-模组介绍) · [版本对照](#-tc4r-版本对照) · [贡献](#-贡献你的模组)

## 📥 下载

**首次安装**建议从 [Thaumcraft 4R 官方发布页](https://github.com/thaumcraft-port/thaumcraft-4r/releases) 下载同一批次的本体和配套附属。Minecraft 1.20.1 选 Forge，1.21.1 选 NeoForge。解压运行包，将 JAR 放进 `mods`，另装对应版本的 Curios 和 TerraBlender。请勿混用其他移植版的本体或附属。

**单独下载或更新**时，请按游戏版本从下表选择 JAR，并先移除同一模组的旧版。当前收录 **39** 个文件，表格直接链接到 `main` 分支。[历史整包](https://github.com/thaumcraft-port/thaumcraft-addons/releases) 可能早于本页版本。下载后可核对 [SHA-256](#-校验和)。

- 本次同步的本体及六个配套附属来自 [Build 20813](https://github.com/thaumcraft-port/thaumcraft-4r/releases/tag/build-20813-20261226T103016Z-37c66d)。运行包已含神秘工匠、禁忌魔法、污秽魔法、节点力学、神秘扭曲学和神秘基础学，无需重复安装。
- 神秘能源需要 AE2。NeoForge 版秽玄天工 3.0.17 的模组 ID 已由 `zmod` 改为 `huixuantiangong`，需要 Mekanism 10.7.19。更新前请备份存档。
- [模组介绍](#-模组介绍)列出各版本声明的其他必需依赖。神秘领域（Thaumic Additions）0.1.6 已内置 `hclite`。Thaumcraft Client Tweaks 仅装在客户端。
