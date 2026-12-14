---
repo: "li-yangshuai/iFCN"
name: "iFCN"
description: "iFCN: Automated Design Platform for Molecular FCN Circuits"
readmeQualityOk: true
url: "https://github.com/li-yangshuai/iFCN"
language: "Verilog"
languages: ["Verilog"]
languagePcts: [81]
stars: 15
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2025-03-24T03:58:07Z"
lastCommitAt: "2026-12-14T09:52:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 63
undervaluedScore: 29
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/1c94db96e577d9382673790539dfe0bffe9c2ed6d080ae403de4c35e322742e2/li-yangshuai/iFCN"
---

# iFCN

**简体中文** · [English](https://github.com/li-yangshuai/iFCN/blob/HEAD/README.en.md) · [发行说明与源码](https://github.com/li-yangshuai/iFCN/releases/latest) · [界面指南](https://github.com/li-yangshuai/iFCN/blob/HEAD/doc/README.md)

iFCN 是一款基于 Qt 的场耦合纳米电路设计工具。你可以从 Verilog 网表自动布局布线，也可以手工编辑 QCA 元胞版图，再运行物理仿真、查看波形和估算功耗。

## 下载与安装

| 系统 | 最新稳定版 | 安装方式 |
| --- | --- | --- |
| Windows 10 及以上 · x64 | [下载安装程序](https://github.com/li-yangshuai/iFCN/releases/latest/download/iFCN-windows-x86_64-setup.exe) | 运行 `.exe`，按提示安装 |
| Ubuntu 24.04 · amd64 | [下载 DEB](https://github.com/li-yangshuai/iFCN/releases/latest/download/iFCN-ubuntu-24.04-amd64.deb) | 在下载目录运行 `sudo apt install ./iFCN-ubuntu-24.04-amd64.deb` |
| macOS 15 及以上 · Apple Silicon | [下载 DMG](https://github.com/li-yangshuai/iFCN/releases/latest/download/iFCN-macos-arm64.dmg) | 打开磁盘映像，将 `iFCN.app` 拖入 Applications |

macOS 版仅含原生算法，未捆绑 2DDWave-LGD 和 LGD Max 所需的 Python 后端。应用未经 Apple 公证，首次打开时系统可能要求确认。

从 **v0.10** 起，选择 **Help → Check for Updates…** 可检查 GitHub 上的新稳定版。若有适合本机的更新，先保存电路，再点击 **Download and Install**。安装版会自动下载、校验 SHA-256 并安装。Ubuntu 需要系统授权，macOS 需要安装目录的写入权限。便携版需手动完成安装。
