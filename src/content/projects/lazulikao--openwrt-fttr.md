---
repo: "LazuliKao/openwrt-fttr"
name: "openwrt-fttr"
description: "OpenWrt 全光组网基础设施 | FTTR & GPON OLT infrastructure for OpenWrt PON networks"
readmeQualityOk: true
url: "https://github.com/LazuliKao/openwrt-fttr"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
topics: ["fttr", "olt", "openwrt", "xpon"]
stars: 39
forks: 17
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 9
recentReleases: 0
createdAt: "2026-10-10T10:04:52Z"
lastCommitAt: "2026-12-16T09:12:02Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 38
maintainers: ["LazuliKao", "crysister", "weiqingan"]
openGraphImageUrl: "https://opengraph.githubassets.com/218bc1533849203f27f60dec923c749db0589fa15b440e0bfa27fee30b76d1c6/LazuliKao/openwrt-fttr"
---

# OpenWrt FTTR

包含 H3C HM2004-DU、FiberHome AN4475-G2/G1A 与 Tianyi TYFZA1 FTTR 驱动和用户态控制器的 OpenWrt feed。
源码仓库：<https://github.com/LazuliKao/openwrt-fttr>

## 仓库结构

- `h3c-fmcs/`：内核驱动、FPGA 初始化、PLOAM/OMCI/GEM 通道及驱动测试。
- `h3c-fmcs-firmware/`：H3C HM2004-DU Micro-OLT FPGA 固件包（`FTTR_TOP.sbit`）。
- `fiberhome-fsl/`：FiberHome AN4475-G2 FSL 内核驱动，经独占 SPI 通道提供有界收发（FSL 协议与光控策略在 `fttr/` 用户态实现）。
- `tyfza1-cane-fpga/`：Tianyi TYFZA1 Cane 2.5G FTTR FPGA 内核驱动（MDIO Clause-22 寄存器透传、DW-SPI0 bitstream 加载、GPIO reset/状态控制、nvmem 校表回读），依赖 `TARGET_rtl9617c`；GPON/SerDes/光控策略全部在 `fttr/` 用户态实现。
- `fttr/`：Rust FTTR 控制器 `fttrd`、CLI 工具 `fttrctl`、多厂商设备适配与可裁剪 ACS（用户态源码位于 `fttr/src/src/`）。

---

## 快速接入（PonWrt）

### 1. 添加 Feed 并编译

在 OpenWrt 的 `feeds.conf.default` 或自定义 `feeds.conf` 中加入：

```text
src-git fttr https://github.com/LazuliKao/openwrt-fttr.git
```

在 PonWrt 根目录执行：

```sh
./scripts/feeds update fttr
./scripts/feeds install -a -p fttr
make defconfig
make package/feeds/fttr/h3c-fmcs/compile V=s
make package/feeds/fttr/fiberhome-fsl/compile V=s
make package/feeds/fttr/tyfza1-cane-fpga/compile V=s
make package/feeds/fttr/openwrt-fttr/compile V=s
```
