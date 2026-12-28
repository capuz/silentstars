---
repo: "Lykhoyda/ask-llm"
name: "ask-llm"
description: "MCP server and CLI for second opinions: lets Claude Code, Codex and Cursor consult Codex, Claude, Gemini, Grok and local Ollama models for code review and plan debate"
readmeQualityOk: true
url: "https://github.com/Lykhoyda/ask-llm"
homepage: "https://lykhoyda.github.io/ask-llm/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
topics: ["ai", "claude", "claude-ai", "claude-code", "claude-mcp", "gemini", "gemini-mcp", "mcp", "claude-code-plugin", "codex-plugin"]
stars: 22
forks: 4
openIssues: 0
closedIssues: 104
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-02-19T17:23:57Z"
lastCommitAt: "2026-12-28T13:33:48Z"
lastReleaseAt: "2026-04-09T09:12:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 61
maintainers: ["Lykhoyda", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0ca891e02015ce29569e3d3c9cdc72da3be605f42a561afa163d82f9c566d383/Lykhoyda/ask-llm"
discussionCount: 0
---

# Ask LLM

**Second opinions for coding agents.**

Get a second opinion on your code or plan, inside your coding assistant, using the model subscriptions you already have.

For individual developers and small teams who already use a coding assistant and pay for another model subscription: ask a different vendor's model to **review your changes** or **challenge your plan**, without API keys, copy-paste, or leaving the session.

```text
You:    ask codex to review src/auth.ts for security issues
Codex:  ⚠ verifyToken() compares tokens with === — not timing-safe (line 42)
        ⚠ the session cookie is missing a SameSite attribute
Claude: Good catches — applying both fixes to src/auth.ts.
```

## Install

You need Node.js 24+ on Linux or macOS. Before your first review, both your coding assistant (for example Claude Code) and the provider you will consult (for example Codex) must be installed and signed in. Ask LLM configures the connection; it does not install providers or sign you in. If a provider CLI such as Codex has never been signed in on this machine, sign in first and rerun setup.

```bash
npm i -g @ask-llm/mcp && ask-llm setup
```
