---
repo: "ankitdotgg/making-gemini-useful-with-claude"
name: "making-gemini-useful-with-claude"
description: "Run Gemini's large context next to Claude through Antigravity's official ACP server (agy acp). The old headless MCP bridge is retired."
readmeQualityOk: true
url: "https://github.com/ankitdotgg/making-gemini-useful-with-claude"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 36
forks: 3
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-04-12T09:42:38Z"
lastCommitAt: "2026-12-10T15:52:13Z"
lastReleaseAt: "2026-04-13T08:29:05Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 13
maintainers: ["ankitdotgg"]
openGraphImageUrl: "https://opengraph.githubassets.com/2e4f09e7bbecc6c580307813ec9e0a05529551f22e6721f1bc288f270ad6843c/ankitdotgg/making-gemini-useful-with-claude"
---

# Making Gemini Useful with Claude

Run Gemini's large context next to Claude, through Google's own ACP server, on your personal sign-in. Gemini reads the big input, Claude works on the short result.

The original MCP bridge in this repo (`server.py`) is retired. It ran `gemini -p` headless, and Google now suspends accounts for headless or third-party use of a personal Gemini or Antigravity sign-in. Google allows one appeal. The old front page is kept at [docs/legacy-mcp-bridge.md](https://github.com/ankitdotgg/making-gemini-useful-with-claude/blob/HEAD/docs/legacy-mcp-bridge.md).

```mermaid
flowchart TD
    U["You"]
    C["ACP client (T3 Code, Zed, ...)"]
    A["agy acp (Antigravity CLI)"]
    G["Google, your personal sign-in"]

    U -- "prompt" --> C
    C -- "ACP over stdio" --> A
    A -- "OAuth, handled by agy" --> G
    G -. "response" .-> A
    A -. "result" .-> C
    C -. "answer" .-> U
```

## Quick start

Install the Antigravity CLI from Google's own installer:

```bash
# macOS and Linux
curl -fsSL https://antigravity.google/cli/install.sh | bash

# Windows PowerShell
irm https://antigravity.google/cli/install.ps1 | iex
```

Check it and sign in once:
