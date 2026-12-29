---
repo: "usezn/zn"
name: "zn"
description: "The local security layer for coding agents. Use Claude Code, Codex CLI, Cursor, OpenCode, Antigravity or the ZCode desktop app (plus Gemini CLI and Copilot CLI, experimental) without exposing your secrets, your data or your systems. Open source (MIT), no account, nothing sent by default."
readmeQualityOk: true
url: "https://github.com/usezn/zn"
homepage: "https://usezn.com"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [69]
topics: ["agent-security", "ai-agents", "ai-security", "llm-security", "local-first", "mcp", "mcp-server", "security", "claude-code", "codex"]
stars: 6
forks: 2
openIssues: 5
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-08-24T20:08:53Z"
lastCommitAt: "2026-12-29T17:06:07Z"
lastReleaseAt: "2026-10-15T06:39:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 55
maintainers: ["tljohnsilver"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1345364734/a3ceacc7-b6fe-406b-bf1d-d40b547771f9"
discussionCount: 1
---

zn-gate guards your secrets, your data and your systems while you use Claude Code, Codex CLI, Cursor, OpenCode, Antigravity or ZCode desktop app (plus Gemini CLI (experimental) and Copilot CLI (experimental)).<br/>
  An open-source security layer that runs on your machine, between your agent and the tools and content it touches.

---

**For:** developers using Claude Code, Codex CLI, Cursor, OpenCode, Antigravity, ZCode desktop app, Gemini CLI (experimental), Copilot CLI (experimental) or any MCP client, and teams building agents with MCP, LangChain, CrewAI or LlamaIndex.

**What it does:** keeps secret values out of what your agent sends to its model, checks what your agent reads and calls for prompt injection, and audits prompts, skills and configs. Everything runs on your machine, is MIT-licensed and needs no account. The Python package has no runtime dependencies; the npm package's only one is `age-encryption` (with its `@noble`/`@scure` dependencies) for the secret vault, bundled in the package.
