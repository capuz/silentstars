---
repo: "HumpbackLab/tidesense"
name: "tidesense"
description: "Lightweight, open-source (hardware and software) stereo VIO"
readmeQualityOk: true
url: "https://github.com/HumpbackLab/tidesense"
language: "Python"
languages: ["Python", "C++", "C"]
languagePcts: [30, 30, 24]
stars: 277
forks: 43
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-09-23T03:37:38Z"
lastCommitAt: "2026-12-14T09:36:38Z"
lastReleaseAt: "2026-12-06T05:15:55Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 87
undervaluedScore: 28
maintainers: ["Ncerzzk", "autumnbylee"]
openGraphImageUrl: "https://opengraph.githubassets.com/215abaf5f689f3388505ef831b503f09d3e164498e4f03816fe85c984afc9037/HumpbackLab/tidesense"
---

# TideSense

简体中文 | [English](https://github.com/HumpbackLab/tidesense/blob/HEAD/README.en.md)

基于 SG2002 的双目视觉惯性里程计，在 Arm Cortex-A53 上运行 Linux 与 VIO。
本仓库提供板级 SDK、传感器驱动、标定、录制及 VIO 工具。

## 硬件

| 项目 | 配置 |
| --- | --- |
| 主控 | SG2002，Arm Cortex-A53 |
| 双目 | OV9281 全局快门，设计基线 50 mm |
| 左 / 右 | I²C 7 位地址 0x10 / 0x60，MIPI 2 / 1 lane，右相机倒装 180° |
| IMU | SC7U22，SPI，INT1 中断时间戳，200 Hz |
| 同步 | 每 10 次 IMU 中断触发双目 FSIN，名义 20 Hz |
| 存储 | 纯 SD 启动，无需 SPI NOR/NAND |
| 连接 | USB RNDIS，设备地址 192.168.123.99 |

引脚见 [pin.md](https://github.com/HumpbackLab/tidesense/blob/HEAD/pin.md)，手册见 [docs/](https://github.com/HumpbackLab/tidesense/blob/HEAD/docs/)。
硬件设计按 CC BY-NC-SA 4.0 开源：
https://oshwhub.com/brics-hospital-drone-team/project_hpetjiuj
