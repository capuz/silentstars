---
repo: "querymt/querymt"
name: "querymt"
description: "query.mt"
readmeQualityOk: true
url: "https://github.com/querymt/querymt"
homepage: "https://query.mt"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["ai", "llm", "mcp-client", "agentic-framework", "agents"]
stars: 14
forks: 3
openIssues: 65
closedIssues: 110
watchers: 2
contributors: 9
recentReleases: 0
createdAt: "2025-04-28T11:28:45Z"
lastCommitAt: "2026-12-17T10:28:57Z"
lastReleaseAt: "2026-03-23T20:49:32Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 92
undervaluedScore: 68
maintainers: ["vigsterkr", "zatevakhin", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b34fd6b115271f782328bb27057418b1f53e148c3135deaa239c7ee125c43b65/querymt/querymt"
discussionCount: 0
---

QueryMT

QueryMT is an open-source workspace for coding agents. Ask an agent to trace a bug,
watch it run tests, and review the diff before you accept a change.
Switch between local and cloud models in the same session,
or give a coding agent and a reviewer different models for the same task.

## Start a session

Choose how to open QueryMT:

- **Desktop:** [Download QueryMT Desktop](https://github.com/querymt/querymt/releases/latest) for macOS, Windows or Linux. The app includes `qmtcode`, so you can get started without a terminal.
- **Browser:** [Download `qmtcode`](https://github.com/querymt/querymt/releases/latest), run `qmtcode --dashboard` and open the local address it prints.

In either interface, sign in during setup or go to **Settings > Providers**.
You can use Codex, Claude Code (Anthropic), xAI or Kimi Code, add an API key
for another [provider](https://github.com/querymt/querymt/blob/HEAD/docs/docs/core/available-providers.md), or run a local
model with Ollama or llama.cpp.
For an OpenAI-compatible endpoint, reuse the `openai` plugin under a custom
name in `providers.toml` and set `base_url` to the provider's API URL.
