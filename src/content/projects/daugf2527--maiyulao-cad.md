---
repo: "daugf2527/maiyulao-cad"
name: "maiyulao-cad"
description: "Draw, edit, inspect and measure DWG/DXF | 卖鱼佬看图王 · AI 绘图、改图、算量与审图。Pure Rust MCP server & CLI for Claude Code, Cursor, Codex and Gemini. No AutoCAD or ODA required. BOM, dimensions, vector PDF, diff, GIS tiles | QQ群 450053762"
readmeQualityOk: true
url: "https://github.com/daugf2527/maiyulao-cad"
homepage: "https://github.com/daugf2527/maiyulao-cad"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [76, 23]
topics: ["ai-agent", "architecture", "autocad", "bom", "cad", "claude-code", "cursor", "dwg", "dxf", "engineering"]
stars: 189
forks: 35
openIssues: 27
closedIssues: 16
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-12-09T00:13:59Z"
lastCommitAt: "2026-12-16T15:27:41Z"
lastReleaseAt: "2026-12-09T06:55:13Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 79
undervaluedScore: 31
maintainers: ["daugf2527", "tqsJohn", "kanalia7355"]
openGraphImageUrl: "https://opengraph.githubassets.com/5eb4d3714f3097c6c5463b4c2fda3e900c57244c6c1962082ecebd226b18ec24/daugf2527/maiyulao-cad"
---

# 🐟 Maiyulao CAD (卖鱼佬看图王)

### Draw, edit, measure and review DWG and DXF files with your AI agent
**No AutoCAD · No ODA · Standalone Rust Binary · 100% Local & Air-Gapped · Native Built-in MCP Server**
**免装 AutoCAD / 免 ODA · 一个纯 Rust 单文件 · 原生绘图与编辑 / 算量 BOM / 抓假尺寸审图 / 矢量 PDF / 红线对比**

**English** | [简体中文 (完整中文推广版)](https://github.com/daugf2527/maiyulao-cad/blob/HEAD/README_ZH.md)

## What's new in v11.3.1

**Create an editable CAD drawing from scratch.** From the extracted CLI archive, run the commands below to draw walls, doors, windows, furniture, room labels and dimensions. Measure the exterior outline including walls on the AREA layer. If the binary is outside PATH, use `./maiyulao-cad` on Linux or macOS and `.\maiyulao-cad.exe` in PowerShell.

```sh
maiyulao-cad annotate --create examples/apartment.json -o apartment.dwg --json
maiyulao-cad render apartment.dwg -o plan.jpg --theme dark --max-px 1000
maiyulao-cad measure apartment.dwg --layer AREA --loops --json
```

Change the output suffix to `.dxf` for DXF. MCP exposes `cad_annotate` and Python exposes `create_drawing`. For edits, query a snapshot first and save the result to a new file.
