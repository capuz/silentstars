---
repo: "Scottcjn/open-xdna"
name: "open-xdna"
description: "Open-source bring-up + verified matmul on the first-gen AMD XDNA1 (Phoenix/Hawk Point) NPU on Linux — the gen FastFlowLM/Lemonade skip. RyzenAI-npu1, mlir-aie/IRON, XRT."
readmeQualityOk: true
url: "https://github.com/Scottcjn/open-xdna"
homepage: "https://elyanlabs.ai"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [73, 27]
topics: ["amd", "heterogeneous-computing", "iron", "linux", "llm-inference", "npu", "peano", "phoenix", "radeon-780m", "ryzen-ai"]
stars: 45
forks: 3
openIssues: 4
closedIssues: 1
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2026-06-24T01:00:56Z"
lastCommitAt: "2026-12-15T23:35:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 62
undervaluedScore: 6
maintainers: ["Scottcjn", "Crypteaucajun"]
openGraphImageUrl: "https://opengraph.githubassets.com/413aea18295c41a98405f72026823fd5d348c0f671945fae357eee38d8dcd9ca/Scottcjn/open-xdna"
fundingLinks: ["KO_FI:https://ko-fi.com/elyanlabs", "CUSTOM:https://rustchain.elyanlabs.ai/donate"]
---

# ⚡ open-xdna

### Running AI on the AMD NPU that AMD says you can't.

**The first-generation XDNA1 NPU — "Phoenix" / "Hawk Point" — in millions of Ryzen laptops, brought up on Linux with 100% open source. Models running on the silicon. Custom vector kernels hand-authored in the AIE ISA.**

---

> **FastFlowLM** and **AMD Lemonade** — the stacks everyone points to for "LLMs on the Ryzen AI NPU" — support **XDNA2 only**. If you own a **Ryzen 7040 / 8040** laptop, AMD's answer for your NPU on Linux is *"not available — use the GPU."*
>
> **`open-xdna` is the answer that says "here's how."**

```
$ xrt-smi examine
  [0000:06:00.1]   RyzenAI-npu1   aie2   6x5      ←  the chip they left behind, alive on Linux
```
