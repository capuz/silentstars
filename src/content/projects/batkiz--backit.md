---
repo: "batkiz/backit"
name: "backit"
description: "a scoop bucket"
readmeQualityOk: true
url: "https://github.com/batkiz/backit"
language: "PowerShell"
languages: ["PowerShell"]
languagePcts: [100]
topics: ["scoop", "scoop-apps", "scoop-bucket"]
stars: 12
forks: 4
openIssues: 1
closedIssues: 8
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2018-12-12T07:17:53Z"
lastCommitAt: "2026-11-30T15:15:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 98
undervaluedScore: 73
maintainers: ["github-actions[bot]", "batkiz", "jryang2026-code"]
openGraphImageUrl: "https://opengraph.githubassets.com/f4f8aa392e08d50f7ab456a679d7751d1dc94b2553aedc5f55f03973e1ae0043/batkiz/backit"
---

[readme-en/about](#about)

[readme-cn/中文介绍](#关于)

# 关于

本仓库为 [scoop](https://github.com/lukesampson/scoop) 的一个 bucket，_backit_ 是对 _bucket_ 的一个转写（其实是因为我是个取名废啦）。

本 bucket 主要目的是自用，所以说我可能不会遵循 scoop 的一些规则，如使软件尽可能 portable、对软件 homepage 的严格区分。另外由于我懒得切换分支，因此可能会在某段时间内产生大量的无意义（如：`update`）的提交。

对于其中的软件，大抵是如下几类：

* 对官方（main, extras）中的描述文件不满意，进行了少量修改的
* 对官方更新速度不满意，直接复制过来的
* 自己发现的软件，兴致所至写出的 manifest，暂且未给官方提 PR 的
* 由于软件本身问题，不适合提交至官方的

注意：本 bucket 的后续所有软件均不再会有 32 位（i386/x86/ia32 等）支持，已有的 32 位信息亦随时可能删除，请有 32 位需求的用户尽早做好应对手段。

如果你在使用过程中遇到了什么问题，欢迎提 issue、发 PR。当然也欢迎给我点个 star 啦（

## 安装、卸载

安装：

```powershell
scoop bucket add backit https://github.com/batkiz/backit
```

卸载：

```powershell
scoop bucket rm backit
```

## 已移至官方 bucket

以下 manifest 已从本仓库移除（2026-10-11 首批，2026-10-12 补充 LINQPad），后续请使用对应的官方替代项。

| 原 backit manifest | 官方替代项 |
| --- | --- |
| `delta` | `main/delta` |
| `dotter` | `main/dotter` |
| `ffsend` | `main/ffsend` |
| `buildkit` | `main/buildkit` |
| `gojq` | `main/gojq` |
| `less-windows` | `main/less` |
| `llvm` | `main/llvm`；ARM64 使用 `main/llvm-arm64` |
| `motrix` | `extras/motrix` |
| `artcraft` | `extras/artcraft` |
