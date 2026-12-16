---
repo: "HYGON-AI/deepgemm-das"
name: "deepgemm-das"
description: "实现高性能量化通用矩阵乘与 MoE 分组矩阵计算内核，面向海光 HCU 硬件，为大模型训练与推理场景提供算子算力加速。"
readmeQualityOk: true
url: "https://github.com/HYGON-AI/deepgemm-das"
language: "Cuda"
languages: ["Cuda", "C++"]
languagePcts: [60, 23]
stars: 7
forks: 15
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 9
recentReleases: 0
createdAt: "2026-09-09T02:08:33Z"
lastCommitAt: "2026-12-16T02:08:17Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 77
undervaluedScore: 61
maintainers: ["yanzixu", "Xiaoyy-opt", "Leewzh"]
openGraphImageUrl: "https://opengraph.githubassets.com/b20c0874011ed33c5a53352349f5c86a8a75254552e94d3fdf35191c03c2f20d/HYGON-AI/deepgemm-das"
---

# deepgemm

## 简介

DeepGEMM 是面向 HCU 的高效矩阵乘法库，支持多种数据类型的 GEMM 和 MoE 分组计算。

## 上游归属

本仓库基于 DeepGEMM 进行 HCU 平台适配和扩展。

- 上游仓库：[deepseek-ai/DeepGEMM](https://github.com/deepseek-ai/DeepGEMM.git)
- 上游分支：`main`
- 初始公开版登记的上游 Commit：`559d79fb6994a58b8a15b4b93bf13ccc16edf247`
- 上游许可证：MIT
- Modified by Hygon Information Technology Co., Ltd.

## 安装

环境要求沿用当前实现：PyTorch 2.0 以上、DTK 24.04 / 25.04 / 26.04 / 26.10。不同算子和架构的具体要求见 API 文档与对应测试。

```bash
python3 setup.py bdist_wheel
```

MegaMoE fabric 通信需要 DTK 26.10+；旧 DTK 下的 HIP IPC 路径和构建说明见 [MegaMoE 文档](https://github.com/HYGON-AI/deepgemm-das/blob/HEAD/megamoe/README.md)。

## 算子介绍

### Grouped GEMM

下表列出主要 Python 接口。权重重排函数必须与对应算子及配置配套使用；不同路径的权重布局不能直接混用。
