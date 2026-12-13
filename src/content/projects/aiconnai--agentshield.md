---
repo: "aiconnai/agentshield"
name: "agentshield"
description: "🛡️ Offline Rust security scanner for AI agent tools & MCP servers — MCP, Hermes Agent, CrewAI, LangChain/LangGraph, GPT Actions, Cursor Rules. Catches command injection, credential exfiltration, SSRF & unsafe file access; a typical MCP server scans in <50 ms. CLI, GitHub Action, VS Code, SARIF."
readmeQualityOk: true
url: "https://github.com/aiconnai/agentshield"
homepage: "https://aiconnai.github.io/agentshield/"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["ai-agents", "ai-security", "github-actions", "mcp", "sarif", "security-scanner", "static-analysis", "code-scanning", "crewai", "langchain"]
stars: 25
forks: 2
openIssues: 0
closedIssues: 28
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-02-14T02:51:47Z"
lastCommitAt: "2026-12-13T18:09:53Z"
lastReleaseAt: "2026-06-15T18:04:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 57
maintainers: ["limaronaldo"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc45c68d740e062b196aea530ccd60b885f087326cc192e01ffdfa0739ed7dd2/aiconnai/agentshield"
---

# AgentShield

**Find risky behavior in MCP and AI agent extensions before they ship.**

- [Website & Interactive Playground](https://aiconnai.github.io/agentshield/)
- [Contributing](https://github.com/aiconnai/agentshield/blob/HEAD/CONTRIBUTING.md)
- [Code of Conduct](https://github.com/aiconnai/agentshield/blob/HEAD/CODE_OF_CONDUCT.md)
- [Security Policy](https://github.com/aiconnai/agentshield/blob/HEAD/SECURITY.md)
- [License](https://github.com/aiconnai/agentshield/blob/HEAD/LICENSE)

AgentShield is an offline, high-performance Rust security engine for teams shipping tool-enabled AI agents across the modern AI stack. Native adapters cover MCP servers, OpenClaw skills, Hermes Agent configs, CrewAI, LangChain/LangGraph, GPT Actions, and Cursor Rules; the same checks help harden repositories built around OpenAI Agents SDK, Claude Code, Claude Desktop MCP setups, Browser Use, FastMCP, GitHub MCP Server, Playwright MCP, and other tool-heavy workflows.

It catches command injection, credential exfiltration, SSRF, unsafe file access, runtime package installs, prompt-injection surfaces, and dependency hygiene issues before an agent can call those tools.
