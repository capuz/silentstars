---
repo: "wudahua/MCP_CREO_MechDog"
name: "MCP_CREO_MechDog"
description: "Use MCP to turn Creo into a backend that AI can model directly: generate native, editable feature trees from a single sentence, including sketches, extrusions, revolves, holes, sheet metal, assemblies, drawings, lofts, and airfoils. Driven by the official Toolkit, with save, reload, and read-back verification at every step. Windows, Creo 9/10/12."
originalDescription: "用 MCP 把 Creo 变成 AI 可直接建模的后端：一句话生成可编辑的原生特征树——草图、拉伸、旋转、孔、钣金、装配、工程图、放样、翼型。官方 Toolkit 驱动，每步保存重载回读验证。Windows，Creo 9/10/12。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wudahua/MCP_CREO_MechDog"
language: "C"
languages: ["C", "Python"]
languagePcts: [58, 33]
topics: ["ai-agents", "cad", "cpp", "creo", "llm", "mcp", "mechanical-engineering", "model-context-protocol", "parametric-modeling", "ptc"]
stars: 64
forks: 12
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-10-07T15:26:30Z"
lastCommitAt: "2026-12-16T09:08:02Z"
lastReleaseAt: "2026-10-16T11:14:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 31
maintainers: ["xiechangbin", "118119019"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f984cdadbadcd2efda7b549404ea2d3f72a3a69a98c389aced5ac4317627913/wudahua/MCP_CREO_MechDog"
---

# MCP_CREO_MechDog 0.83.0

     

Current stable release **0.83.0** (2026-12-16 MINOR; 130 public tools, 20 by default in compact mode; 12 built-in seeds). This release establishes a declarative response field tier registry (`essential` / `diagnostic` / `verbose`) and implements `verbose -> diagnostic` tiered trimming within a 32 KiB budget. It also adds summary budget protection for `creo_inspect_model(detail="compact")`, where key fields and failure evidence are never truncated. The `tools/list` payload for the 20 compact-mode tools was slimmed from about 71 KiB to 23,368 bytes (≤ 40 KiB; full schemas and call validation unchanged). It adds on-demand `keyword` lookup to `creo_capabilities`, routing for the hidden `creo_execute_plan` tool, and syncs the `creo-modeling` Skill. [DEV-127](https://github.com/wudahua/MCP_CREO_MechDog/blob/HEAD/docs/work-items/DEV-127.md), [FEAT-175](https://github.com/wudahua/MCP_CREO_MechDog/blob/HEAD/docs/work-items/FEAT-175.md) · [Release notes](https://github.com/wudahua/MCP_CREO_MechDog/blob/HEAD/docs/release-notes/RELEASE_NOTES_0.83.0.md) · [GitHub Release](https://github.com/wudahua/MCP_CREO_MechDog/releases/tag/v0.83.0)
