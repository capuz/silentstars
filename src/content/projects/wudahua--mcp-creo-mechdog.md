---
repo: "wudahua/MCP_CREO_MechDog"
name: "MCP_CREO_MechDog"
description: "Use MCP to turn Creo into a backend that AI can model directly: generate editable native feature trees from a single sentence, covering sketches, extrusions, revolves, holes, sheet metal, assemblies, drawings, lofts, and airfoils. Driven by the official Toolkit, with save, reload, and readback verification at every step. Windows, Creo 9/10/12."
originalDescription: "用 MCP 把 Creo 变成 AI 可直接建模的后端：一句话生成可编辑的原生特征树——草图、拉伸、旋转、孔、钣金、装配、工程图、放样、翼型。官方 Toolkit 驱动，每步保存重载回读验证。Windows，Creo 9/10/12。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wudahua/MCP_CREO_MechDog"
language: "C"
languages: ["C", "Python"]
languagePcts: [51, 39]
topics: ["ai-agents", "cad", "cpp", "creo", "llm", "mcp", "mechanical-engineering", "model-context-protocol", "parametric-modeling", "ptc"]
stars: 110
forks: 15
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-10-07T15:26:30Z"
lastCommitAt: "2026-12-31T11:29:01Z"
lastReleaseAt: "2026-12-31T11:28:27Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 79
undervaluedScore: 28
maintainers: ["xiechangbin", "118119019"]
openGraphImageUrl: "https://opengraph.githubassets.com/218971511ec34b09afe3ee559b67c45be7f2ddafae394bf2ba2dc85ba2964788/wudahua/MCP_CREO_MechDog"
---

# MCP_CREO_MechDog 0.145.0

     

## Real Creo Modeling Showcase

The following assemblies were modeled by this service in **Creo Parametric 10.0.0.0** and colored by part. Click an image to view the original Creo screenshot.

| Five-Cylinder Radial Piston Mechanism | Dual-Sprocket Roller Chain Drive | Planetary Gear Set |
| :---: | :---: | :---: |
| [](https://github.com/wudahua/MCP_CREO_MechDog/blob/HEAD/docs/images/radial_five.jpg) | [](https://github.com/wudahua/MCP_CREO_MechDog/blob/HEAD/docs/images/roller_chain.jpg) | [](https://github.com/wudahua/MCP_CREO_MechDog/blob/HEAD/docs/images/planetary_gearset.jpg) |
| **16 part types · 113 instances**<br>Five cylinder groups spaced 72° apart, each cylinder fitted with 7 cooling fins. | **9 part types · 116 instances**<br>Two 12-tooth sprockets connected by 24 links of roller chain, 20 mm pitch. | **8 part types · 25 instances**<br>An 18-tooth sun gear, 3 planet gears, and a 54-tooth ring gear in mesh. |

All three assemblies were saved and reopened, with colors checked part by part. Creo's exact interference check returned **0 interferences** in the pictured poses; the full range of motion was not verified.
