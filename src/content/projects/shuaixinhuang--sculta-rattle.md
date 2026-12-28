---
repo: "ShuaixinHuang/sculta-rattle"
name: "sculta-rattle"
description: "Sculta is an open-source 3D modeling engine built with Rattle. AI assistants use MCP to design parametric parts, edit models, and check mechanical assemblies for interference."
readmeQualityOk: true
url: "https://github.com/ShuaixinHuang/sculta-rattle"
language: "Python"
languages: ["Python"]
languagePcts: [77]
topics: ["rattle", "rust", "3d-modeling", "ai-native", "3d-engine", "3d-graphics", "ai-agents", "cad", "mcp", "mcp-server"]
stars: 337
forks: 28
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 6
createdAt: "2026-12-19T06:18:05Z"
lastCommitAt: "2026-12-28T13:55:03Z"
lastReleaseAt: "2026-12-28T07:08:11Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 26
maintainers: ["ShuaixinHuang", "liugedragon", "mengyun250-max"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b9fd438c1b954034f6c4fafdf87c20475286a40817fd5aba0eb23a4def27f0e/ShuaixinHuang/sculta-rattle"
---

## 性能对比 · Box benchmarks

| **28.1×** | **−14.9%** | **10/10** |
| :---: | :---: | :---: |
| 盒体生成吞吐量<br>Box throughput | OBJ 批量导出耗时<br>Batch export time | 输出逐字节一致<br>Byte-identical runs |

**Sculta Rattle 与原版 Sculta** 在同一台 AMD EPYC 9V74 上使用 rustc 1.85.1 编译，表中耗时取 10 轮中位数。  
**Sculta Rattle and original Sculta** were built with rustc 1.85.1 on the same AMD EPYC 9V74 host. Times are medians of ten runs.

| 每轮任务 · Workload | Sculta | Sculta Rattle | 结果 · Result |
| :--- | ---: | ---: | ---: |
| 50 万个盒体 · 500k boxes | 200.33 ms | 7.13 ms | **28.1×** throughput |
| 内存格式化 · Format 30k records | 91.38 ms | 77.25 ms | **−15.5%** |
| OBJ 写盘 · Export 30k records | 91.92 ms | 78.20 ms | **−14.9%** |
| OBJ 文件大小 · File size | 7,986,056 B | 7,986,056 B | **0 B** |

Sculta Rattle 直接把 8 个顶点和 6 个面写进定长数组，省去构建和转换通用网格的开销。加入文本格式化和写盘后，整体导出速度为原版的 **1.18 倍**。10 轮输出均逐字节一致。

Sculta Rattle writes eight vertices and six faces directly into fixed-size arrays, avoiding general mesh allocation and conversion. Including formatting and disk writes, export runs **1.18×** as fast. All ten file pairs matched byte for byte.
