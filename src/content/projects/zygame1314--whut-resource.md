---
repo: "zygame1314/whut-resource"
name: "whut-resource"
description: "Wuhan University of Technology Resource Sharing Platform"
originalDescription: "武汉理工大学资源共享平台"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zygame1314/whut-resource"
homepage: "https://resource.haolishare.com/"
language: "JavaScript"
languages: ["JavaScript", "CSS"]
languagePcts: [71, 21]
stars: 26
forks: 2
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-11-29T06:57:10Z"
lastCommitAt: "2026-12-27T12:48:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 52
maintainers: ["zygame1314"]
openGraphImageUrl: "https://opengraph.githubassets.com/9b6f551b6cfc5e55bf9bed100a3092c9a5ae020151097738c0313b4102867615/zygame1314/whut-resource"
---

# WHUT Resource | WHUT Resource Sharing Platform

> Passing the light from one lamp to another, until the whole place is brightly lit

A non-profit learning resource sharing platform for Wuhan University of Technology. It aggregates past exam papers, courseware, notes and other academic materials, and gives students convenient resource browsing, search and upload services.

**Online access**: [resource.haolishare.com](https://resource.haolishare.com)

---

## Feature Overview

### 📂 File Browsing and Management
- Directory tree sidebar navigation (lazy loading) + breadcrumb path
- List/grid view switching, multiple sorting options
- File type filters (folder / link / PDF / document / image / video)
- Paginated browsing (20 items per page)
- Favorites + folder subscriptions (update reminders)

### 🔍 Smart Search
- **Full-text search**: based on SQLite FTS5, with character-level Chinese tokenization and abbreviation matching
- **AI semantic search**: vector embeddings (Qwen3-Embedding) + reranking (bge-reranker), understanding the intent of natural language queries
- **Search history / sticky search bar**: local records and quick reuse; automatically docks when scrolling
