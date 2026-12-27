---
repo: "guinacio/streamlit-mcp-playground"
name: "streamlit-mcp-playground"
description: "Try out MCP servers: run tools, read resources and prompts, or let a model use them and see every step. Streamlit, FastMCP and LangChain."
readmeQualityOk: true
url: "https://github.com/guinacio/streamlit-mcp-playground"
language: "Python"
languages: ["Python"]
languagePcts: [94]
topics: ["chat-application", "chatgpt", "langchain", "local-llm-playground", "mcp", "ollama", "playground", "streamlit"]
stars: 50
forks: 15
openIssues: 0
closedIssues: 7
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2025-04-12T14:20:48Z"
lastCommitAt: "2026-12-27T12:46:47Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 82
undervaluedScore: 54
maintainers: ["claude", "guinacio"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/965149547/1be832be-0dc2-4749-8eb3-9dd1db578588"
---

# MCP Playground

An app to try out servers that use the [Model Context Protocol](https://modelcontextprotocol.io) (MCP). It runs on your computer and is written in Python with Streamlit, FastMCP and LangChain.

- Connect to a server: a command on your computer (stdio) or an address (Streamable HTTP).
- Run its tools by hand, read its resources, fill in its prompts.
- Let a model use the tools, and see each step: what was called, with which arguments, how long it took and what came back.
- Follow a slow tool that the server runs as a task, answer its questions and stop it.
- See the skills that a server offers, read them, and let a model load one after you allowed it.
- Open the small app that a tool can bring with it, in a frame that is cut off from the page and the internet.
- Decide which calls may run. In the chat, the app asks by default before each tool that the server does not mark as read only.

## Start

You need [uv](https://docs.astral.sh/uv/). It also gets Python for you.

```
git clone https://github.com/guinacio/streamlit-mcp-playground.git
cd streamlit-mcp-playground
uv run streamlit run app.py
```
