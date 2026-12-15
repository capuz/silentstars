---
repo: "H-000-H/mini_tree"
name: "mini_tree"
description: "A middleware framework for simulating Linux platforms and device trees for both operating systems and bare-metal environments/为os和裸机提供模拟linux dts树,platform模型和osal os抽象的中间件"
readmeQualityOk: true
url: "https://github.com/H-000-H/mini_tree"
language: "C"
languages: ["C", "Python"]
languagePcts: [65, 20]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-06-01T13:54:58Z"
lastCommitAt: "2026-12-15T10:06:09Z"
lastReleaseAt: "2026-12-07T14:54:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 29
maintainers: ["H-000-H"]
openGraphImageUrl: "https://opengraph.githubassets.com/f9a69701f74bc8258935ace5d3cbcac0b4970b7a6939baff1be0dd95a652347e/H-000-H/mini_tree"
---

# mini-tree

平台无关的嵌入式 C 中间件。编译期设备树 + 静态驱动模型 + 可选 OS 后端（裸机 / mini-os / FreeRTOS / RT-Thread），应用层直接用各内核原生 API，不被迫套一层 OS 抽象。

[English](#english) · [中文](#中文)

---

## English

### What it is

- **Device tree at configure time.** `tools/dts/dtc-lite.py` parses board `.dts`/`.dtsi` and generates `board_nodes.h`, `board_devtable.h/.c`, `board_probe.c`, `board_handles.h`, `dt_config_gen.h` and `dt_used_drivers.txt`. Device lookup, probe tables and lock slots are all compile-time; no runtime `strcmp`.
  Disabled nodes (`status = "disabled"`) are removed along with their whole subtree through the parent chain, including probe entries, lock slots and driver source selection. `DTC_GEN_COUNT_*` is emitted explicitly (including `0`), so pool capacities really collapse to zero.
- **Static device / driver model.** `struct device` holds the compiled node, `file_operations`, a per-device recursive lock, lifecycle I/O state and an O(1) `bus_host` pointer. `open`/`init`/`close` are optional — a driver that fully initializes in `probe()` can leave them `NULL` and enters `DEVICE_STATUS_RUNNING` automatically.
