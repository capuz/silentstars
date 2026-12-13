---
repo: "kerlenton/mcpsnoop"
name: "mcpsnoop"
description: "Wireshark for MCP. A transparent proxy between your AI client and MCP server. Watch every call live in your terminal, fail CI on what it finds, export OpenTelemetry spans."
readmeQualityOk: true
url: "https://github.com/kerlenton/mcpsnoop"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["mcp", "model-context-protocol", "bubbletea", "claude", "cli", "codex", "cursor", "debugging", "devtools", "golang"]
stars: 371
forks: 35
openIssues: 0
closedIssues: 78
watchers: 3
contributors: 22
recentReleases: 0
createdAt: "2026-06-27T10:25:09Z"
lastCommitAt: "2026-12-13T18:15:38Z"
lastReleaseAt: "2026-07-12T19:37:23Z"
status: "thriving"
tags: []
healthScore: 95
undervaluedScore: 26
maintainers: ["kerlenton", "dependabot[bot]", "pacocartones"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1282103176/f81923d7-6ae8-4245-8b7b-487d3bd681bd"
discussionCount: 0
---

**Wireshark for MCP.** mcpsnoop sits between your AI client and your MCP server
and records every JSON-RPC frame they exchange, with no change to either side.
Watch it live in your terminal, fail CI on what it finds, or send it to your
tracing backend as OpenTelemetry spans.

## For agents

If you are an agent that has to debug, test or review an MCP server, install
the skill and follow it:

```bash
npx skills add kerlenton/mcpsnoop
```

Or keep these lines in `AGENTS.md` or `CLAUDE.md`:

```markdown
When an MCP server misbehaves, or has to be checked, use mcpsnoop (`npx -y mcpsnoop`).
Run `mcpsnoop --check -- <server command>`, piping the JSON-RPC requests into it.
Exit code 1 means findings, printed at the end. Read the frames with
`mcpsnoop export -T text`. Do not guess from logs.
```

In Claude Code the plugin brings the same skill:

```bash
claude plugin marketplace add kerlenton/mcpsnoop
claude plugin install mcpsnoop@mcpsnoop
```

In OpenCode the plugin goes further and records every local MCP server on its
own:

```json
{
  "plugin": ["file:///Users/you/mcpsnoop/plugins/opencode/index.js"]
}
```
