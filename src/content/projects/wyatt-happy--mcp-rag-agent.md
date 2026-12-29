---
repo: "Wyatt-Happy/mcp-rag-agent"
name: "mcp-rag-agent"
description: "Secure, decentralized RAG + MCP agent framework: custom tools, file upload, enterprise auth/audit, pluggable vector stores."
originalDescription: "Secure, decentralized RAG + MCP agent framework: custom tools, file upload, enterprise auth/audit, pluggable vector stores."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Wyatt-Happy/mcp-rag-agent"
language: "Python"
languages: ["Python"]
languagePcts: [69]
topics: ["ai-agents", "django", "knowledge-graph", "langgraph", "mcp", "milvus", "postgresql", "rag", "self-hosted", "vue"]
stars: 45
forks: 11
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-12-19T16:37:24Z"
lastCommitAt: "2026-12-29T05:33:55Z"
lastReleaseAt: "2026-12-24T13:53:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 23
maintainers: ["Wyatt-Happy"]
openGraphImageUrl: "https://opengraph.githubassets.com/90f64c6757ccd78578e8881808fa127a7af37b839e166aaa3c078e365fa68371/Wyatt-Happy/mcp-rag-agent"
discussionCount: 1
---

**MCP RAG Agent** puts document retrieval, streaming Q&A, and a knowledge graph in one workspace. You can preview it in the browser first, then deploy the frontend and backend on a single machine. You configure the administrators, data, models, and tools yourself.

**[Main branch updates · multi-step answers merged into one reply, continue asking after an interruption](#whats-new)** · [Stable release v0.5.2](https://github.com/Wyatt-Happy/mcp-rag-agent/releases/tag/v0.5.2) · [128 GB single-machine deployment](https://github.com/Wyatt-Happy/mcp-rag-agent/blob/HEAD/docs/DEPLOY_128GB.md)

## 📸 Live UI Preview

The following screenshots come from a 1440 × 900 browser demo. All content is fictional sample data.

## 🚀 Try the Workspace First

You need Git and Node.js 24. Use the commands below to start a demo page that listens only on localhost.

```bash
git clone --single-branch --branch main https://github.com/Wyatt-Happy/mcp-rag-agent.git
cd mcp-rag-agent/frontend
npm ci --ignore-scripts
npm run demo -- --host 127.0.0.1 --port 5173 --strictPort
```
