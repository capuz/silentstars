---
repo: "jackie-cqz/HarnessMesh"
name: "HarnessMesh"
description: "Work with the coding agents on all your own computers from one local panel. Pair your computers, talk to Claude Code, Codex, OpenCode, Pi or DeepSeek Harness over ACP wherever they run, and let them hand work to each other through a built-in MCP server."
readmeQualityOk: true
url: "https://github.com/jackie-cqz/HarnessMesh"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [73, 23]
topics: ["acp", "agent-client-protocol", "ai-agents", "claude-code", "codex", "coding-agents", "developer-tools", "mcp", "multi-agent", "opencode"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-10-29T13:07:34Z"
lastCommitAt: "2026-12-12T18:45:59Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 47
maintainers: ["jackie-cqz"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac33009d57e51d9b52bb48d5035327f0431d159d87ca36c4044ba0f5be7feebc/jackie-cqz/HarnessMesh"
---

HarnessMesh lets coding agents delegate work across computers you own. From Pi on your laptop, you can ask DeepSeek Harness on a paired workstation to run a project's tests, then retrieve the result using the original request ID. The same workflow works between agents on one computer.

Use MCP or Pi’s `/mesh` command to reach a shared Pi or DeepSeek Harness window. The owner chooses the window and the source profile that can use it. Pi also supports a separately verified background worker. [ACP](https://agentclientprotocol.com) remains available for managed execution.

With a running daemon, `hmesh panel` opens the read-only monitor. Use `hmesh panel --admin` for the existing owner controls. The setup command below, `panel --start-daemon`, also opens owner controls. [Native sessions](https://github.com/jackie-cqz/HarnessMesh/blob/HEAD/docs/native-hosts.md) · [Integration packs](https://github.com/jackie-cqz/HarnessMesh/blob/HEAD/docs/integrations.md) · [Protocol and recovery](https://github.com/jackie-cqz/HarnessMesh/blob/HEAD/docs/live-delivery.md)
