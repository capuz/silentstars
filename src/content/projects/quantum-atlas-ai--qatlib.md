---
repo: "quantum-atlas-ai/qatlib"
name: "qatlib"
description: "The Lean 4 Library for Quantum Computing and Quantum Information"
readmeQualityOk: true
url: "https://github.com/quantum-atlas-ai/qatlib"
homepage: "https://quantum-atlas-ai.github.io/qatlib/"
language: "Lean"
languages: ["Lean"]
languagePcts: [99]
topics: ["formal-verification", "lean4", "quantum-algorithms", "quantum-computing", "quantum-information", "theorem-proving", "formal-mathematics", "mathlib"]
stars: 15
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-11-10T07:07:23Z"
lastCommitAt: "2026-12-16T16:44:08Z"
lastReleaseAt: "2026-12-16T15:31:32Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 88
undervaluedScore: 50
maintainers: ["TMYTiMidlY", "JunkaiWang-TheoPhy"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1452321600/409848c9-701e-4842-937e-c2e47cc42968"
discussionCount: 0
---

**面向量子计算与量子信息的 Lean 4 形式化库**

简体中文 ｜ [English](https://github.com/quantum-atlas-ai/qatlib/blob/HEAD/README.en.md)

[定理依赖星图（2D / 3D）](https://quantum-atlas-ai.github.io/qatlib/dependencies.html)

---

## <a id="overview"></a>简介

**Qatlib** 是面向量子计算与量子信息的 [Lean 4](https://lean-lang.org/) 形式化库，构建于 [`mathlib4`](https://github.com/leanprover-community/mathlib4) 之上，并直接依赖 [`Physlib`](https://github.com/leanprover-community/physlib)。

库中涵盖数学基础、可复用的算法原语，以及文献中的定理与资源复杂度界。

### 选择合适的仓库

- **Qatlib** 提供 Foundations 通用定义与引理、Concepts 可复用模型与算法接口，以及 Papers 中的论文结果。Papers 以 [Quantum Algorithm Zoo 的参考文献](https://quantumalgorithmzoo.org/#references)为收录范围。目录已核实 545 条，另有 13 条身份待核，单独标记。任何来源的论文都可以贡献通用数学接口。
- **领域论文仓**（`Qatlib<PaperDomain>`）维护各领域的论文证明、原文勘误和覆盖记录。各仓只直接依赖统一版本的 Qatlib，独立构建。文献互引通过 Metadata 查询，跨领域共享的数学接口由主库提供。
- **[计算证书](https://github.com/quantum-atlas-ai/qatlib-certificates)** 提供可选的有限计算、外部固定版本引用和手动验证任务。需要时再领取对应归档。

### 从 v2026.12.11 迁移

[论文库](https://quantum-atlas-ai.github.io/qatlib/papers.html)将 548 条原主库记录分配到 14 个领域仓。打开旧链接或按论文 ID 检索，即可找到接收仓、逐项结论与勘误。旧综述只保留历史记录。新增论文应有明确可形式化的数学结论。
