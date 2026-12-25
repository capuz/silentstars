---
repo: "Govcraft/acton-ai"
name: "acton-ai"
description: "Rust framework and CLI for building AI agents with tool calling, MCP, and structured output. Use OpenAI, Anthropic, or Ollama. Run the agent loop on an ESP32 with inference on a host."
readmeQualityOk: true
url: "https://github.com/Govcraft/acton-ai"
homepage: "https://govcraft.github.io/acton-ai/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["actor-model", "ai-agents", "ai-framework", "anthropic", "llm", "ollama", "openai", "rust", "tool-use", "agent-framework"]
stars: 5
forks: 0
openIssues: 2
closedIssues: 24
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-05-17T03:26:58Z"
lastCommitAt: "2026-12-25T03:56:58Z"
lastReleaseAt: "2026-08-30T22:26:05Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 90
undervaluedScore: 82
maintainers: ["rrrodzilla", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/afceeb61e36cd78a262f0e8d0025b289af499b13dc75cbab292d79aadba524e3/Govcraft/acton-ai"
fundingLinks: ["GITHUB:https://github.com/Govcraft"]
---

# Acton AI

Acton AI is a Rust framework and CLI for building AI agents. Define tools as Rust functions or connect to a Model Context Protocol (MCP) server. Acton AI checks each tool request against your rules, runs allowed calls, and sends the results back to the model.

[Acton Reactive](https://govcraft.github.io/acton-reactive/) supervises each agent, prompt, and tool call. You can set tool timeouts, switch providers on failure, or let an [ESP32 control the agent loop](#run-the-agent-loop-on-an-esp32) while a host handles inference.

[Guides](https://govcraft.github.io/acton-ai/) · [Rust API](https://docs.rs/acton-ai/) · [Examples](https://github.com/Govcraft/acton-ai/tree/main/examples) · [CLI downloads](https://github.com/Govcraft/acton-ai/releases/latest) · [Upgrade to 0.42](https://govcraft.github.io/acton-ai/docs/upgrading-to-0-42)

## Try it locally

The [Rust](#give-an-agent-a-rust-function) and [CLI](#run-a-job-from-the-command-line) examples use [Ollama](https://ollama.com/) without an API key. If Ollama isn't running, start it with `ollama serve` in a separate terminal. Download the model once.

```sh
ollama pull qwen3:4b-instruct
```
