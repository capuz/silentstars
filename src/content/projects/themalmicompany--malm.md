---
repo: "themalmicompany/malm"
name: "malm"
description: "Open-source evals: watch Claude Code, Codex and OpenCode use your CLI or MCP server"
readmeQualityOk: true
url: "https://github.com/themalmicompany/malm"
homepage: "https://docs.malmhq.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["agent-experience", "ai-agents", "claude-code", "codex", "developer-tools", "evals", "llm-evaluation", "mcp", "model-context-protocol", "opencode"]
stars: 9
forks: 0
openIssues: 35
closedIssues: 12
watchers: 1
contributors: 3
recentReleases: 2
createdAt: "2026-12-06T14:09:30Z"
lastCommitAt: "2026-12-08T13:47:26Z"
lastReleaseAt: "2026-12-08T09:48:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 47
maintainers: ["DwcQuocXa", "nguyenfamj", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1485839938/70a71c6f-d141-4554-98cb-9dc0f82a018a"
discussionCount: 0
---

---

Malm shows how AI agents use your product.

- **Evals** give agents like Claude Code, Codex and OpenCode real tasks through your CLI, MCP server or plugin, record every call, and grade what they did.

Open source under Apache 2.0. Runs on your own machine.

## Get started

You need:

- macOS or glibc Linux
- Node.js 22.14+
- Git
- Docker with Buildx and 6 GiB of memory
- A model key: `ANTHROPIC_API_KEY`, `OPENAI_API_KEY` or `DEEPSEEK_API_KEY`

The local server runs Claude Code, Codex and OpenCode. Claude Code needs `ANTHROPIC_API_KEY`, Codex `OPENAI_API_KEY`, and OpenCode `DEEPSEEK_API_KEY`. Claude Code can also run on a Claude plan (`malm server up --claude-plan`). Install the CLI, start a local server and sign in:

```sh
npm install -g @malmhq/malm
git clone https://github.com/themalmicompany/malm.git
cd malm
malm server up --admin-email you@example.com --admin-name "Your Name" --admin-org "Your Organization"
malm login
```

Open the set-password link that `server up` prints, then run `malm login`.
