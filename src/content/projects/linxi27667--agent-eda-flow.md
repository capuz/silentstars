---
repo: "linxi27667/agent-eda-flow"
name: "agent-eda-flow"
description: "Hardware engineering and verification MCP platform for AI agents and JLCEDA Professional Edition (.eprj3/.epro2) (50 CLI/53 MCP + v3.9.0 companion extension): A4/A3 zero-overlap schematics, 17-layer-stack SI/PI, constrained placement and routing with multi-candidate optimization, RS-274X real-copper LVS and four-source sign-off, controlled ngspice numerical acceptance, and module contracts #JLCEDA AI Ecosystem Warm-up Match"
originalDescription: "面向AI Agent与嘉立创EDA专业版(.eprj3/.epro2)的硬件工程与验证MCP平台(50 CLI/53 MCP + v3.9.0伴生扩展)：A4/A3零重叠原理图、17套叠层SI/PI、约束布局布线与多候选优化、RS-274X实铜LVS与四源签核、受控ngspice数值验收与模块契约 #嘉立创EDA AI生态热身赛"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/linxi27667/agent-eda-flow"
homepage: "https://linxi27667.github.io/agent-eda-flow/"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["ai-agent", "easyeda", "eda", "embedded-hardware", "emc", "esp32", "mcp", "pcb-design", "schematic", "stm32"]
stars: 16
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-05T07:38:38Z"
lastCommitAt: "2026-12-27T15:39:52Z"
lastReleaseAt: "2026-12-18T03:48:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 47
maintainers: ["linxi27667"]
openGraphImageUrl: "https://opengraph.githubassets.com/e2a644f81c35746d8e0b392184da4e2aba98ef02b802a9feac1170bf28c35cec/linxi27667/agent-eda-flow"
---

# AgentEDA-Flow (`agent-eda-flow`)

**Board drawing starts with [autonomous Agent drawing and editing](https://github.com/linxi27667/agent-eda-flow/blob/HEAD/docs/AGENT_DRAWING.md). First trace the actual pins, then have the Agent specify positions, bend points, and vias. The historical cases and feature list below are kept as compatibility material and are not used to draw boards through automatic placement, pathfinding, routing, or optimization.

> **Check the scope first.** `review` aggregates design checks and four-stage sign-off. `auto-layout` covers only placement and routing, and `workflow-check` covers only progress. `tapeout-signoff --require-full-fab` returns `2` when evidence is missing and `1` when hard errors are found. Offline passes and SPICE file generation do not provide tape-out authorization. External artwork checks require installing `geometry`. See [W2 real-copper verification and local comparison diagrams](https://github.com/linxi27667/agent-eda-flow/blob/HEAD/docs/W02_ARTWORK_LVS.md) and [W0, W1 baseline](https://github.com/linxi27667/agent-eda-flow/blob/HEAD/docs/W01_VERIFICATION.md).
