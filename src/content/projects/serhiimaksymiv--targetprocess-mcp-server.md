---
repo: "SerhiiMaksymiv/targetprocess-mcp-server"
name: "targetprocess-mcp-server"
description: "Target Process MCP server"
readmeQualityOk: true
url: "https://github.com/SerhiiMaksymiv/targetprocess-mcp-server"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 13
forks: 13
openIssues: 1
closedIssues: 2
watchers: 2
contributors: 10
recentReleases: 0
createdAt: "2026-03-19T13:14:08Z"
lastCommitAt: "2026-12-18T09:56:53Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 87
undervaluedScore: 65
maintainers: ["mcsymiv", "SerhiiMaksymiv", "Epimetheus"]
openGraphImageUrl: "https://opengraph.githubassets.com/13a20aa8783668c8ababa3f8b9d08355cc30a1b66ca7c6e8cdaf8364f156f21b/SerhiiMaksymiv/targetprocess-mcp-server"
---

# Targetprocess MCP Server

An **MCP (Model Context Protocol) server** that enables AI assistants to interact with the **Targetprocess** project management platform through structured tools and natural language workflows.

This server exposes powerful capabilities for querying, creating, and managing Targetprocess entities such as user stories, bugs, tasks, and features.

It acts as a **bridge between LLM agents and the Targetprocess API**, providing:

- Structured **tool-based access**
- Semantic, natural-language-driven workflows

---

## Features
  - Create standalone bugs or bugs linked to a user story/bug card
  - Retrieve TP entities: bugs, user stories, features, releases

- **LLM-Friendly Tools**
  - Designed for Claude MCP AI agents

---

## Use Cases examples:

- "Show me currently active release"
- "write me test cases based on 145322 tp user story"
- "write detailed test cases based on 145642 bug, format them inside html <div> element, create a test plan and add test cases to it"
- "add a comment to 145155 card saying 'test'"
- "write test cases based on 145640 feature"
- "create a bug based on 145637 user story where Add Tile flyout (for a…
