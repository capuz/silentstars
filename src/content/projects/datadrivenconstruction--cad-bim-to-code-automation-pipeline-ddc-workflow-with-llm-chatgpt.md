---
repo: "datadrivenconstruction/CAD-BIM-to-Code-Automation-Pipeline-DDC-Workflow-with-LLM-ChatGPT"
name: "CAD-BIM-to-Code-Automation-Pipeline-DDC-Workflow-with-LLM-ChatGPT"
description: "Automatically generate any useful, project-specific Python code (e.g. volume grouping, charts, QC reports) directly from raw Revit (IFC, DWG) data."
readmeQualityOk: true
url: "https://github.com/datadrivenconstruction/CAD-BIM-to-Code-Automation-Pipeline-DDC-Workflow-with-LLM-ChatGPT"
homepage: "https://datadrivenconstruction.io/"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook"]
languagePcts: [100]
topics: ["ai", "chatgpt", "conversion", "converter", "dwg", "ifc", "llm", "n8n", "pipeline", "revit"]
stars: 60
forks: 17
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-06-19T14:39:46Z"
lastCommitAt: "2026-12-28T12:13:06Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 28
maintainers: ["datadrivenconstruction"]
openGraphImageUrl: "https://opengraph.githubassets.com/c0e25bd6aa4798eb7d02507ec068b6274e98a258089be1f806aa01660a59afde/datadrivenconstruction/CAD-BIM-to-Code-Automation-Pipeline-DDC-Workflow-with-LLM-ChatGPT"
---

# 🚀 CAD-(BIM)-to-Code Automation Pipeline with LLM (ChatGPT)

**Revit (.rvt), AutoCAD (.dwg), IFC, MicroStation (.dgn) → Excel + AI-Generated Python Analysis — no Autodesk® or openBIM tools required**

> 🔄 Built for fully offline workflows using [n8n](https://n8n.io) + [DataDrivenConstruction Converters](https://cadbimconverter.com)

---

## 🛠 Features

- 🔄 Convert `.rvt`, `.ifc`, `.dwg` to:
  - 📊 Excel (element data as a matrix - project elements in the rows, all properties of all elements in the columns))
  - 🧱 Polygonal geometry (only Revit and IFC) into an open geometric format `.dae` (Collada) 
  - 📋 Schedules (only for Revit)
  - 📄 Drawing Sheets (PDF) (only for Revit)
- ✅ Quality Control with validation rules
- 🤖 Ask AI to generate custom Python code
- 📈 Instantly get charts, stats, summaries from your model

---

## 📦 Installation Guide

### 1. Install `n8n` on Windows

Before installing n8n, make sure **Node.js** (which includes `npm`) is installed:

- Download from: [https://nodejs.org/en/download](https://nodejs.org/en/download)

```bash & cmd
npx install -g n8n
n8n start
```
or
``` bash & cmd
npx n8n
```
