---
repo: "tibrezus/xdna-npu-toolkit"
name: "xdna-npu-toolkit"
description: "Detect, validate, enable and assess the AMD XDNA NPU on Linux. Dependency-free. Gives an honest, machine-specific LLM-feasibility verdict for XDNA 1 (Phoenix) vs XDNA 2 (Strix)."
readmeQualityOk: true
url: "https://github.com/tibrezus/xdna-npu-toolkit"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["7840hs", "amd", "amdxdna", "linux", "npu", "phoenix", "ryzen-ai", "strix", "xdna", "xrt"]
stars: 6
forks: 3
openIssues: 3
closedIssues: 112
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-06-13T20:11:06Z"
lastCommitAt: "2026-12-27T10:36:06Z"
lastReleaseAt: "2026-12-26T11:22:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 67
maintainers: ["tibrezus"]
openGraphImageUrl: "https://opengraph.githubassets.com/308db30720bfeafa8f760e7e538c968ca1ca06409db24f2dca4c2120edadd6d1/tibrezus/xdna-npu-toolkit"
---

# xdna-npu-toolkit

**Detect, validate, enable and assess the AMD XDNA NPU on Linux — and embed text
with it.** The diagnostics are dependency-free (stdlib Python ≥3.9 — the
project's declared floor; on 3.8 the engine CLI dies at `argparse
.BooleanOptionalAction`). The bundled
engine `xdna-embed` needs `pip install '.[serve]'`, plus `pyxrt` and the `mlir-aie`
(IRON) wheels to run on the NPU itself.

This toolkit answers the question every Ryzen-AI laptop owner eventually asks:
*"Can I run LLMs on my NPU on Linux?"* It gives a **machine-specific, evidence-based
verdict** by reading the live AIE tile-array geometry straight from the `amdxdna`
driver — and it fixes the two common blockers that keep a stock NPU from being usable
at all (the memlock limit and the NPU power mode).

It does **not** run LLMs. On XDNA 1 (Phoenix / Hawk Point, e.g. the Ryzen 7 7840HS) no
open tool *can* — see [Why can't I run LLMs on my XDNA 1 NPU?](#why-cant-i-run-llms-on-my-xdna-1-npu)
below. This toolkit is the honest, working layer *underneath* that: it gets the NPU
fully enabled and tells you exactly what is and isn't possible on your silicon.
