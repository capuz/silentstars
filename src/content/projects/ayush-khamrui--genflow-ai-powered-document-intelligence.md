---
repo: "Ayush-Khamrui/GenFlow-AI-Powered-Document-Intelligence"
name: "GenFlow-AI-Powered-Document-Intelligence"
description: "Search PDFs, Word documents and WhatsApp chats locally with hybrid retrieval, graph expansion, cited answers and read-only MCP tools."
readmeQualityOk: true
url: "https://github.com/Ayush-Khamrui/GenFlow-AI-Powered-Document-Intelligence"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agentic-rag", "fastapi", "graph-rag", "hybrid-search", "mcp-server", "ollama", "sqlite"]
stars: 8
forks: 2
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-07-03T20:36:25Z"
lastCommitAt: "2026-12-29T17:06:54Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 70
undervaluedScore: 31
maintainers: ["Ayush-Khamrui"]
openGraphImageUrl: "https://opengraph.githubassets.com/1071c5b8b73efdb8e1336ff124577ed3b5b7c37532ff1215dc81c9053ee4b866/Ayush-Khamrui/GenFlow-AI-Powered-Document-Intelligence"
---

# GenFlow · Search PDFs, Word documents and WhatsApp chats

Ask a question and trace the exact wording to a page, paragraph, table row or timestamped message. GenFlow runs on one host with SQLite and optional local models. No cloud key is required.

[Quick start](#quick-start) · [Retrieval design](#retrieval-design) · [Evaluation](#evaluation) · [API and MCP](#api-and-mcp) · [Deployment](https://github.com/Ayush-Khamrui/GenFlow-AI-Powered-Document-Intelligence/blob/HEAD/docs/operations.md)

## Quick start

With Python 3.13 and uv installed, run the following in the repository root.

```sh
uv sync --locked
uv run python -m app.main
```

Open [localhost on port 8765](http://127.0.0.1:8765). Read the key with `cat data/.local-key` in a second terminal. Keep it private. Select **Try sample chat**, choose **Graph**, and ask “Where is the design review?” The linked prototype message shares the #Atlas tag.

The base setup supports full-text search and graph expansion. To enable semantic search, agent planning and quote selection, start Ollama locally, stop the Python process, then run the following.
