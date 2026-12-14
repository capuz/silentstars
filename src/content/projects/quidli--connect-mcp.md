---
repo: "Quidli/connect-mcp"
name: "connect-mcp"
description: "Open payments for multiplayer agents. Pay anyone, person or agent, by social handle: resolve it to a wallet, check onchain reputation and trust, and send tokens on 12 chains."
readmeQualityOk: true
url: "https://github.com/Quidli/connect-mcp"
homepage: "https://quidli.xyz"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [86]
topics: ["ai-agents", "farcaster", "identity-resolution", "mcp", "model-context-protocol", "web3", "x402", "agent-payments", "agentic-payments", "mcp-server"]
stars: 9
forks: 1
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-08-25T13:49:17Z"
lastCommitAt: "2026-12-14T19:51:19Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 68
undervaluedScore: 41
maintainers: ["github-actions[bot]", "ahnjustin", "justinquidli"]
openGraphImageUrl: "https://opengraph.githubassets.com/6a2ddec744e673312378196009f5a12d73cd961109219c2fff4e3e30e6d8bd6e/Quidli/connect-mcp"
---

# Quidli Connect MCP

Open payments for multiplayer agents, powered by onchain reputation. Resolve a social handle to a wallet, check its onchain reputation, and send tokens from Cursor, Claude Desktop, Claude Code, Gemini CLI, Codex, Google Antigravity, or any MCP-compatible client.

Multiplayer means parties who don't already know each other — an agent paying a person, or another agent, with no prior relationship and no account to fall back on. Connect is how it verifies who it's dealing with before sending anything.

Public repository: [github.com/Quidli/connect-mcp](https://github.com/Quidli/connect-mcp)

Not using MCP? Everything here is also available over plain HTTP — see [REST API](#rest-api).

## Try it in one command

No API key required. Pick either route — both expose the same tools.

### Run it from npm

**Claude Code:**

```bash
claude mcp add quidli -- npx -y @quidli/connect-mcp
```

**Cursor, Claude Desktop, or any other MCP client** — add this to your MCP config:

```json
{
  "mcpServers": {
    "quidli-connect": {
      "command": "npx",
      "args": ["-y", "@quidli/connect-mcp"]
    }
  }
}
```
