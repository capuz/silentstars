---
repo: "Hanerson/CANNESS"
name: "CANNESS"
description: "DeepSeek Harness plugin for Ascend CANN operator development: spec → kernel → test package → remote NPU evaluation → CANNBench export · Ascend CANN operator development for DeepSeek Harness"
originalDescription: "面向昇腾 CANN 算子开发的 DeepSeek Harness 插件：规格 → kernel → 测试包 → 远端 NPU 评测 → CANNBench 导出 · Ascend CANN operator development for DeepSeek Harness"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Hanerson/CANNESS"
homepage: "https://github.com/Hanerson/CANNESS#readme"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [82]
topics: ["ascend", "ascendc", "cann", "deepseek-harness", "dsh", "dsh-plugin", "npu", "operator-development", "typescript", "cannbench"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 4
createdAt: "2026-10-29T13:49:08Z"
lastCommitAt: "2026-12-27T10:33:37Z"
lastReleaseAt: "2026-12-27T10:36:09Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 57
maintainers: ["Hanerson", "Star-Drift-nywoo"]
openGraphImageUrl: "https://opengraph.githubassets.com/95361e54d00607e6cb4538edc47a89cb3009caedcc5b72fc041f9355f6c4c66b/Hanerson/CANNESS"
---

# CANNESS

[English](https://github.com/Hanerson/CANNESS/blob/HEAD/README.en.md) · [Documentation index](https://github.com/Hanerson/CANNESS/blob/HEAD/docs/README.md) · [Download v1.2.0-rc.1](https://github.com/Hanerson/CANNESS/releases/tag/v1.2.0-rc.1) · [Changelog](https://github.com/Hanerson/CANNESS/blob/HEAD/CHANGELOG.md) · [1.2.0 Upgrade Guide](https://github.com/Hanerson/CANNESS/blob/HEAD/docs/contracts/1.2.0-migration.md)

CANNESS is a [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (dsh) plugin for Ascend CANN operator development.
It links "operator spec → kernel → reproducible test package → remote NPU evaluation → iteration within budget → CANNBench submission" into an auditable closed loop:
every conclusion can be traced back to source code, package fingerprints, and remote reports, rather than being scattered across logs from one-off scripts.
