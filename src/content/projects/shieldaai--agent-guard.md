---
repo: "ShieldaAI/agent-guard"
name: "agent-guard"
description: "Limit what an AI agent can do, even when it's misled. Tool-call authorization for AI agents and MCP, mapped to the OWASP Agentic Top 10."
readmeQualityOk: true
url: "https://github.com/ShieldaAI/agent-guard"
homepage: "https://github.com/ShieldaAI/agent-guard#agent-guard-check"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [52, 31]
topics: ["access-control", "ai-agents", "conformance-testing", "human-in-the-loop", "mcp", "model-context-protocol", "nodejs", "security", "tool-authorization", "typescript"]
stars: 5
forks: 3
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2026-10-23T22:23:09Z"
lastCommitAt: "2026-12-29T13:51:35Z"
lastReleaseAt: "2026-11-20T22:26:59Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 75
maintainers: ["shielda-ai", "VODuda"]
openGraphImageUrl: "https://opengraph.githubassets.com/adf55e4ae5b721a8ae089a677151e1ca8ca823c5221516b80751615507e78681/ShieldaAI/agent-guard"
---

# Agent Guard

Agent Guard limits what AI agents can do with your tools and data. It is for teams that let
coding agents work in their repositories (Claude Code, Codex, Cursor, Copilot and others) or
that build their own agents on a model API.

It has two parts, and you can use either one alone.

| | Agent Guard Check | The guard |
| --- | --- | --- |
| What it does | Reads the agent configuration in a repository and shows what each agent can do. On a pull request, it reports what the change made worse. | Sits between an agent and its tools. A tool call runs only if the task was given that tool, on that resource, within its budget, with a person's approval where you require one. |
| When it runs | In CI, in a pre-commit hook, or once on your machine | On every tool call, inside your application |
| You need | Nothing installed: `npx` or a GitHub Action. No account, no network calls. | Code changes in your agent: Node.js 22+, or any language over HTTP (preview) |
| Typical user | A platform or security team reviewing what agents in their repositories are allowed to do | A team building an agent product or an internal agent |
