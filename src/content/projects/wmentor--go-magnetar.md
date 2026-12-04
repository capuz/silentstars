---
repo: "wmentor/go-magnetar"
name: "go-magnetar"
description: "An AI smart shell (agent) with integrated tools, skills and an optional knowledge base. Chat with any OpenAI-compatible LLM, use built-in integrations (web search, Confluence, JIRA, GitHub, GitLab and more), index documents and web pages into a local vector database (RAG), and get answers grounded in your own content. MCP server mode is available."
readmeQualityOk: true
url: "https://github.com/wmentor/go-magnetar"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["ai-agent", "ai-assistant", "cli", "golang", "indexer", "llm", "qdrant", "rag", "ai-tools", "confluence"]
stars: 31
forks: 43
openIssues: 7
closedIssues: 181
watchers: 1
contributors: 48
recentReleases: 10
createdAt: "2026-06-04T16:19:27Z"
lastCommitAt: "2026-12-04T04:43:48Z"
lastReleaseAt: "2026-11-15T08:05:39Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 99
undervaluedScore: 58
maintainers: ["wmentor", "dianatofficial", "jadhavsaurabh"]
openGraphImageUrl: "https://opengraph.githubassets.com/e895a66f3664d169454fa4c84c3550adff158bd5800c31a3d40fa3e2b59436b4/wmentor/go-magnetar"
discussionCount: 2
---

---

---

An AI smart shell with an integrated knowledge base and customizable skills. A single standalone binary with everything included — no dependencies to install, no go install needed. Just download, run, and start chatting with any OpenAI-compatible LLM, run shell commands, indexing documents and web pages into a local vector database, and get answers grounded in your own content.

## What it does

- **Chat** — interactive REPL with multi-turn conversation and automatic context compaction
- **Shell** — execute shell commands directly without LLM in the same line as your chat message (e.g., `ls -la`, `git status`, `cat file.txt`)
- **Index** — `/index <file|url>` adds documents to your RAG knowledge base; documents become immediately available to the AI agent for answering questions
- **Skills** — customize agent behavior with reusable skill files for specialized tasks
- **Subagents** — spawn specialized agents for complex tasks (exploration, research, parallel work)
- **Integrations** — Confluence, JIRA, GitHub, GitLab (all optional, disabled by default); when enabled, simply provide a URL to a page or resource, and the system automatically detects the platform and fetches…
