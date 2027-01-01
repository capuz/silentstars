---
repo: "1837620622/vensim-system-dynamics-skill"
name: "vensim-system-dynamics-skill"
description: "Vensim system dynamics skill for Claude Code, Codex and other AI agents: build and auto-layout .mdl stock-and-flow diagrams, check polarity and feedback loops, simulate, run scenarios and calibration, plot results. Chinese Vensim modeling, layout, simulation and result plots. Non-commercial."
originalDescription: "Vensim system dynamics skill for Claude Code, Codex and other AI agents: build and auto-layout .mdl stock-and-flow diagrams, check polarity and feedback loops, simulate, run scenarios and calibration, plot results. 中文 Vensim 建模、排版、仿真与结果图。Non-commercial."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/1837620622/vensim-system-dynamics-skill"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["causal-loop-diagram", "mdl", "policy-analysis", "python", "simulation", "system-dynamics", "vensim", "stock-flow-diagram", "agent-skills", "data-visualization"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-06-24T17:04:29Z"
lastCommitAt: "2027-01-01T11:43:53Z"
lastReleaseAt: "2027-01-01T02:56:51Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 69
undervaluedScore: 44
maintainers: ["1837620622"]
openGraphImageUrl: "https://opengraph.githubassets.com/5cb6c33dc23a526cda78e73545f693fb5fc5ba32e1cf7f5e6d85c4fcd3276a77/1837620622/vensim-system-dynamics-skill"
---

# Vensim System Dynamics Skill

Simplified Chinese · [English](https://github.com/1837620622/vensim-system-dynamics-skill/blob/HEAD/README.en.md)

A Vensim system dynamics skill for AI coding assistants (Claude Code, Codex, Cursor, Copilot, etc.). It directly reads and writes `.mdl` files that can be opened in Vensim. It generates stock-and-flow diagrams from JSON, tidies up models that others have drawn messily, checks arrow polarity and feedback loops, runs reproducible simulations, scenarios, sensitivity analysis, calibration and policy searches, and then uses Python to produce result charts suitable for papers.

The layout rules come from the official Vensim documentation, Sterman's plotting recommendations, and statistics from 256 public MDL files. They are written into code and executed by commands, rather than left to the model to improvise. No matter which model calls it, the diagrams follow the same rules.

> This project has no affiliation with Ventana Systems. Please open the final structure diagrams in Vensim to verify them before exporting.
