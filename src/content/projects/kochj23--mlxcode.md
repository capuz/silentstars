---
repo: "kochj23/MLXCode"
name: "MLXCode"
description: "Local AI coding assistant for macOS on Apple Silicon: in-process MLX (mlx-swift-lm) with native tool calling and Stop, 14 tools, Xcode extension, widget. AI via NovaAIKit: on/off, Auto failover across MLX, Ollama, TinyLLM, TinyChat, OpenWebUI, Nova Gateway, OpenRouter, OpenAI; Keychain-only keys."
readmeQualityOk: true
url: "https://github.com/kochj23/MLXCode"
homepage: "https://github.com/kochj23/MLXCode"
language: "Swift"
languages: ["Swift"]
languagePcts: [97]
topics: ["ai", "apple-silicon", "code-assistant", "coding-assistant", "copilot-alternative", "developer-tools", "llm", "local-llm", "machine-learning", "macos"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2025-12-04T01:50:13Z"
lastCommitAt: "2026-12-01T21:45:24Z"
lastReleaseAt: "2026-12-01T21:05:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 58
maintainers: ["kochj23", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/262c3571f6fc3802695a5bd583fb42bfe4ab2bf7c7f629cf7754a8dbf2c902bf/kochj23/MLXCode"
discussionCount: 0
---

# MLX Code

A local AI coding assistant for macOS, powered by Apple MLX. By default nothing leaves your Mac: the model runs
in-process on your GPU. When you want more, the same chat can use Ollama, TinyLLM, TinyChat, OpenWebUI, the Nova
Gateway, OpenRouter or OpenAI through [NovaAIKit](https://github.com/kochj23/NovaAIKit), with Auto failover.

MLX Code runs language models directly on Apple Silicon using [mlx-swift](https://github.com/ml-explore/mlx-swift)
and [mlx-swift-lm](https://github.com/ml-explore/mlx-swift-lm) 3.x. It provides a chat interface with 14 built-in
tools that can read files, search code, run shell commands, build Xcode projects, manage Git repos and work with
GitHub, plus any tools from MCP servers you connect.

**New in 6.6:** plan mode with per-hunk approval on a git branch, a local embeddings index that feeds relevant code
into chat automatically, speculative decoding with a draft model, an MCP client, and per-turn file checkpoints with
rewind and session restore.

Written by Jordan Koch.

---

## See it in action

A narrated tour of MLX Code (Nova's AI voice; all data on screen is synthetic sample data).
