---
repo: "qzshch/ninfer-kvmem"
name: "ninfer-kvmem"
description: "Single-GPU NInfer + KVMem integration: multi-lane long contexts, DFlash2 + vision, native prefix reuse and reproducible measurements."
readmeQualityOk: true
url: "https://github.com/qzshch/ninfer-kvmem"
homepage: "https://github.com/qzshch/ninfer-kvmem/blob/main/docs/README.md"
language: "C++"
languages: ["C++", "Cuda"]
languagePcts: [65, 28]
topics: ["cuda", "kvmem", "llm-inference", "long-context", "ninfer", "nvfp4", "prefix-caching", "speculative-decoding"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 21
recentReleases: 2
createdAt: "2026-09-18T21:15:16Z"
lastCommitAt: "2026-12-17T05:28:56Z"
lastReleaseAt: "2026-12-02T14:00:43Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 79
undervaluedScore: 53
maintainers: ["Neroued", "qzshch"]
openGraphImageUrl: "https://opengraph.githubassets.com/57b55fa8028f3cfc4ceeb928058eb1436c235047fecd183435566f22ba358b94/qzshch/ninfer-kvmem"
fundingLinks: ["KO_FI:https://ko-fi.com/neroued"]
---

# NInfer-KVMem

> 基于上游 [Neroued/ninfer](https://github.com/Neroued/ninfer)（`8c115d9`）的 **三层无损 QSA 动态 KVMem + NVMe L3 扩展分支**，面向单卡 RTX 5090 / 5090 D（32 GiB VRAM）高并发长上下文多会话生产推理。
>
> 历史基线主分支已完整备份至 `archive/main-20261202`，当前 `main` 分支即生产验证版本。

---

## 核心改动概览

本仓库在保持上游计算算子与数值精度 **100% 无损一致**（Bit-Exact）的前提下，针对 **Qwen4-35B-A3B（NVFP4 + FP8 + DFlash2 + Host PLE + Vision）** 的多路 512K 超长上下文场景，完成了以下 8 大模块改造：

### 1. M0 / M1：QSA Indexer 与逐层 KV 解耦 + Pageable Host Context
- **QSA 池拆分（M0）**：将 Qwen4 QSA 层的压缩 Indexer Key（小体积、全上下文常驻显存）与 10 层主 KV（大体积、按层可独立换页）解耦为独立池，支持单层粒度索引与驻留管理。
- **Pageable Host Context（M1，`NINFER_HOST_CONTEXT_PAGEABLE=1`）**：以普通可分页主机内存 + `2 × 16 MiB` 固定内存（Pinned）双缓冲环替代巨量 `cudaHostAlloc` 锁页内存，消除 WSL2 / Linux 宿主锁页上限与 OOM 风险；支持 `NINFER_HOST_RESERVE_GIB` 可配置系统预留余量。
