---
repo: "substrate-systems/evermatter"
name: "evermatter"
description: "Evermatter: governed long-term memory for AI agents. A typed knowledge graph with sources, evidence and epistemic status, served over MCP to Claude, ChatGPT, Codex and Cursor. Self-hosted or Evermatter Cloud."
readmeQualityOk: true
url: "https://github.com/substrate-systems/evermatter"
homepage: "https://evermatter.ai"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["agent-memory", "ai-agents", "claude", "knowledge-base", "mcp", "mcp-server", "obsidian", "self-hosted", "chatgpt", "codex"]
stars: 9
forks: 2
openIssues: 135
closedIssues: 175
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-05-18T16:34:03Z"
lastCommitAt: "2026-12-14T08:53:05Z"
lastReleaseAt: "2026-07-05T15:55:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 91
undervaluedScore: 55
maintainers: ["Artexis10", "evermatter-release-bot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/fe74f67c66feb4445b7fa059edb2a484e59bb7a155b0701079ac9e625c7563de/substrate-systems/evermatter"
fundingLinks: ["GITHUB:https://github.com/substrate-systems"]
---

# Evermatter

Durable memory with sources, proof, history, and review for MCP-capable agents.

Evermatter turns an owned Markdown/Obsidian vault into a local knowledge substrate
for Codex, Claude Code, Cursor, chatbots, CLI agents, and any client that can
call MCP tools. Your files stay plain, local, portable, and editable outside the
server.

```text
agent -> MCP tools -> evermatter -> your Markdown / Obsidian vault
```

## Prove it in 30 seconds

```bash
uvx evermatter demo
```

One command, no install, no config, no vault of your own needed:

```text
Evermatter demo — bundled sample vault, keyword mode, fully local
vault: /tmp/evermatter-demo-XXXXXX

1. doctor: PASS (0.8s)
2. find "retrieval": PASS (0.1s)
   - Knowledge Base/Sources/Sessions/2026-06-30-sample-session.md
   - Knowledge Base/Notes/Insights/Retrieval needs owned files.md
3. get retrieval insight: PASS (0.0s)
   - title: Retrieval needs owned files
   - type: insight
   - excerpt: Local-first knowledge tools should retrieve from files the user already owns.
4. audit: PASS (0.0s)

demo PASS — total 1.0s. This is your proof: agents search files you own.
Next: connect your own vault with `evermatter setup`
```
