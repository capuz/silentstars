---
repo: "ZakeryZhu/Agent-for-Research"
name: "Agent-for-Research"
description: "A Zotero research assistant for Windows and Apple Silicon. Install one plugin for PDF reading, OCR, indexing, cited answers and online literature search."
readmeQualityOk: true
url: "https://github.com/ZakeryZhu/Agent-for-Research"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [72, 26]
stars: 24
forks: 2
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 10
createdAt: "2026-11-29T16:57:02Z"
lastCommitAt: "2026-12-17T11:28:11Z"
lastReleaseAt: "2026-12-11T14:47:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 32
maintainers: ["ZakeryZhu"]
openGraphImageUrl: "https://opengraph.githubassets.com/8b4df6f7d86f18b12ddaaf6b5b9ff06a7a7469bcd392a7baa2c396a9dd3e4729/ZakeryZhu/Agent-for-Research"
---

**An AI research agent built into Zotero.**

Read papers, search your library and the web, and follow citations back to their sources.

[**Download (.xpi)**](https://github.com/ZakeryZhu/Agent-for-Research/releases/download/v0.3.69/zotero-research-agent-0.3.54.xpi) · [Install](#quick-install) · [Docs](#documentation--guides) · [简体中文](https://github.com/ZakeryZhu/Agent-for-Research/blob/HEAD/README.zh-CN.md)

https://github.com/user-attachments/assets/580008d9-0f00-43be-ad22-d19db3bd317b

---

      Ask about a passage, a figure, a PDF, or a collection. Click a citation to read the source passage on its original PDF page.
      Use Chrome or Edge with your existing institutional access, or search the public web through TinyFish.
      Search readable PDF text by keyword. Add vector search or OCR when you need it.
      Connect a model or client inside Zotero. Use read-only MCP tools to search your library from an external client.

---

## How Evidence Flows

PDF text extraction and RapidOCR run on your computer. If you start cloud OCR, MinerU receives only the pages that need recognition or table extraction. Remote embedding and reranking services receive the text they process.
