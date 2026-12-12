---
repo: "ZhengXieGang/WriterStudio"
name: "WriterStudio"
description: "GRBL writing-machine host software. Text, tables, LaTeX formulas, TikZ, SVG vector graphics, stroke editing, and handwriting simulation, all in one application. Supports mixed-font typesetting, adjustable random handwriting perturbation, and a paper-alignment reference layer."
originalDescription: "GRBL 写字机上位机软件。文字、表格、LaTeX公式、TikZ、SVG矢量图，笔画编辑，手写模拟 一个软件全搞定。 可多字体混排、可调手写随机扰动、可纸张对齐参考层。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ZhengXieGang/WriterStudio"
language: "Python"
languages: ["Python"]
languagePcts: [94]
stars: 18
forks: 3
openIssues: 5
closedIssues: 5
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-09-17T14:16:06Z"
lastCommitAt: "2026-12-12T18:54:25Z"
lastReleaseAt: "2026-12-04T11:44:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 43
maintainers: ["ZhengXieGang"]
openGraphImageUrl: "https://opengraph.githubassets.com/93d863cb21435d3961cf3546f3741aae72b40d30c435bc20a15a4aa23e074689/ZhengXieGang/WriterStudio"
---

# WriterStudio

**Simplified Chinese** | [English](https://github.com/ZhengXieGang/WriterStudio/blob/HEAD/README.en.md)

GRBL writing-machine host software. Text, tables, LaTeX formulas, TikZ, SVG vector graphics, stroke editing, and handwriting simulation, all in one application:
supports mixed-font typesetting, adjustable random handwriting perturbation, and a paper-alignment reference layer.

## Download and Usage

Download the file for your platform from the [Releases](https://github.com/ZhengXieGang/WriterStudio/releases) page:

| Platform | File | Usage |
|------|------|------|
| Windows | `WriterStudio.exe` | Double-click to run after downloading; no installation required |
| Windows | `WriterStudioMCP.exe` | AI smart typesetting (MCP) bridge; does not need to be run. Referenced by the MCP configuration of AI applications, see [below](#ai-智能排版mcp) |
| macOS | `WriterStudio-macos.zip` | Unzip and drag WriterStudio.app into Applications |
| Linux | `WriterStudio-x86_64.AppImage` | Run `chmod +x` after downloading, then run directly |

Optional: install a TeX toolchain (`xelatex` + `pdftocairo`).
