---
repo: "KIDult2226/y900-porting"
name: "y900-porting"
description: "Lenovo Legion Y900 (TB522FU / SM8750 Snapdragon 8 Elite) Linux porting hub: hardware matrix, porting log, fork index and compiled releases"
readmeQualityOk: true
url: "https://github.com/KIDult2226/y900-porting"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [64, 24]
stars: 15
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-12-18T06:05:28Z"
lastCommitAt: "2026-12-24T10:45:28Z"
lastReleaseAt: "2026-12-23T17:33:41Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 39
maintainers: ["KIDult2226", "KIDult226"]
openGraphImageUrl: "https://opengraph.githubassets.com/ea42a436811139911316467cda9e67b87d924777080a5534aab1110df9555f41/KIDult2226/y900-porting"
---

# Y900 / TB522FU Linux Porting Hub

联想 Y900 13" 平板（Lenovo TB522FU，Qualcomm SM8750 / Snapdragon 8 Elite，Adreno 830）的 Arch Linux ARM64 移植主页：刷入教程、硬件能力矩阵、配置模板、各子仓库索引与编译发布导航。

## 快速开始（Release 优先，不编译）

- 现在默认走 Release，不需要编译内核/应用；从当前主机或另一台 harness 开始请先读 **[`.agents/skills/y900-porting/SKILL.md`](https://github.com/KIDult2226/y900-porting/blob/HEAD/.agents/skills/y900-porting/SKILL.md)**（含主机/板端边界、两条路线、资产校验、SKU 约束、验收与回退）。
- **已有 Arch 系统的平板更新/修复** → 直接看 [REPRODUCE.md 2.10 板端自更新](https://github.com/KIDult2226/y900-porting/blob/HEAD/docs/REPRODUCE.md#210-板端自更新release-直装与回退)。板端联网后由 `flash/arch/board/self-update.sh` 自动选择 `KIDult2226/linux` 最新完整 release（含 portable `boot_b`/userspace/companion；也可用 `RELEASE_TAG=<tag>` 固定），校验 SHA-256、备份、安装、回读核验 `boot_b`；不需要编译内核或应用。可复制 [BOARD-SELF-UPDATE-REQUEST.md](https://github.com/KIDult2226/y900-porting/blob/HEAD/docs/BOARD-SELF-UPDATE-REQUEST.md) 给板端会话。
- **全新安装** → 按 [REPRODUCE.md](https://github.com/KIDult2226/y900-porting/blob/HEAD/docs/REPRODUCE.md) 2.1–2.9。内核、`boot_b`、模块、DTB 用 Release 预编译资产；桌面栈用 `[y900]` Release 包；只需要从自己的原厂转储生成固件 overlay 与拼装 rootfs（`make-rootfs.sh`，不编译）。只有维护者改内核/发 Release 时才需要…
