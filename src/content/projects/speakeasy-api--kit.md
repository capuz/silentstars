---
repo: "speakeasy-api/kit"
name: "kit"
description: "Kit is a coding agent runtime. Claude Code but faster, cheaper and more to the point 🎯"
readmeQualityOk: true
url: "https://github.com/speakeasy-api/kit"
homepage: "https://kitagent.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["coding-agent", "developer-tools", "harness", "harness-ai", "llm-agents"]
stars: 48
forks: 7
openIssues: 19
closedIssues: 65
watchers: 0
contributors: 16
recentReleases: 0
createdAt: "2026-08-24T16:55:28Z"
lastCommitAt: "2026-12-17T22:56:32Z"
lastReleaseAt: "2026-09-01T17:07:21Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 39
maintainers: ["danielkov", "github-actions[bot]", "daviddanialy"]
openGraphImageUrl: "https://opengraph.githubassets.com/6416c1b7438b30056f4439b794293e557930fbc1ede12850ef73d4c0ab23c7ae/speakeasy-api/kit"
---

Kit is a coding agent runtime. It gives the model <strong>one tool</strong> for writing and running programs.<br>
  Kit provides a terminal client, an <a href="https://agentclientprotocol.com/get-started/introduction">Agent Client Protocol (ACP)</a> server, an A2A endpoint, and a subagent orchestrator in one static binary.<br>
  ACP separates agent clients from agent runtimes, so Kit works in compatible editors and can orchestrate other harnesses without custom integrations.

```sh
curl -fsSL https://raw.githubusercontent.com/speakeasy-api/kit/main/install.sh | sh
kit init && kit auth login openai && kit tui
```

---

## Why Kit

Most agent harnesses expose many tools and require one model round trip for each call. Kit exposes `compose` for tool orchestration, plus `ask_user` for interactive decisions when the connected client supports forms. The `compose` argument is a short program in [Runlet](https://github.com/danielkov/runlet). In one round trip, the program can read files, run tests, apply edits, retry failed commands, delegate work to subagents, and return structured data.
