---
repo: "27painter/dsh-sw-cad"
name: "dsh-sw-cad"
description: "DSH/Codex × AutoCAD & SolidWorks · MCP servers + skills, a deliver check that reads the drawing back, and a half-delivery mode that rejects values outside a standards table (Windows, COM)"
readmeQualityOk: true
url: "https://github.com/27painter/dsh-sw-cad"
language: "JavaScript"
languages: ["JavaScript", "PowerShell"]
languagePcts: [52, 31]
topics: ["ai-agent", "autocad", "cad", "deepseek-harness", "dsh-plugin", "mcp", "solidworks", "windows"]
stars: 20
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-10-23T06:13:49Z"
lastCommitAt: "2026-12-01T09:04:56Z"
lastReleaseAt: "2026-12-01T09:05:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 37
maintainers: ["27painter"]
openGraphImageUrl: "https://opengraph.githubassets.com/7a791c95519599d432c03fffca8b6d16f8eba71b307eac8f9072c067f2bb8f5f/27painter/dsh-sw-cad"
---

# dsh-sw-cad

English | [中文](https://github.com/27painter/dsh-sw-cad/blob/HEAD/README.zh.md)

> Other CAD MCP servers hand the agent tools. **This one hands it a delivery it can prove.**

A dsh / Codex / Antigravity plugin that lets an agent drive **AutoCAD and SolidWorks** for real: draw on an ISO sheet,
model a part, export STEP, and then **read the result back** and say whether it holds up. Two MCP servers,
two skills, and one command — `dsh-sw-cad deliver` — that turns "the agent says it finished" into a
verdict you can check. When the drawing has to be checked by someone else, a second profile also holds the
fits, material and surface finish to a table instead of trusting them.

```powershell
dsh-sw-cad deliver D:\work\part-001 --require drawing,pdf
# verdict: pass  (0 failure(s), 0 warning(s))  -> D:\work\part-001\delivery.json
```
