---
repo: "MoJUti/rag_project"
name: "rag_project"
description: "rag"
originalDescription: "rag"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/MoJUti/rag_project"
language: "Python"
languages: ["Python"]
languagePcts: [89]
stars: 33
forks: 6
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-04-11T06:14:18Z"
lastCommitAt: "2026-12-27T15:42:56Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 71
undervaluedScore: 35
maintainers: ["MoJUti"]
openGraphImageUrl: "https://opengraph.githubassets.com/f03fe076f7733f138ffac85d3199d96dadc10ccdaaf18219c50883ac146e8fa9/MoJUti/rag_project"
---

# Chinese Knowledge Base Workbench

Upload documents, review parsing quality and chunk boundaries, then decide whether to ingest them. When asking questions, you can switch retrieval strategies, compare candidate rankings, cite source passages, and see how long each round takes. The UI uses React, TypeScript, and Vite. FastAPI on the local machine serves both the API and the built web page.

[Nine R&D Nodes](https://github.com/MoJUti/rag_project/blob/HEAD/docs/README.md) · [Workbench Guide](https://github.com/MoJUti/rag_project/blob/HEAD/docs/09-可观测性与界面.md) · [Vector Database Comparison Charts](https://github.com/MoJUti/rag_project/blob/HEAD/docs/节点9向量库复测.md) · [Code Standards](https://github.com/MoJUti/rag_project/blob/HEAD/docs/代码规范.md)

## Startup

From the project root directory, use Python 3.11 and Node.js 22.16 or a newer compatible version. For the first installation, you can run the following PowerShell commands. If a virtual environment already exists, skip the creation step. If `.env` already exists, keep the original file.
