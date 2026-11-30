---
repo: "NVIDIA/NeMo-Relay"
name: "NeMo-Relay"
description: "Multi-language agent runtime and library for execution scope management, lifecycle events, and middleware on tool and LLM calls."
readmeQualityOk: true
url: "https://github.com/NVIDIA/NeMo-Relay"
homepage: "https://docs.nvidia.com/nemo/relay"
language: "Rust"
languages: ["Rust"]
languagePcts: [77]
topics: ["agents", "ai", "atif", "atof", "claude-code", "codex", "deepagents", "hermes-agent", "langchain", "langgraph"]
stars: 268
forks: 124
openIssues: 4
closedIssues: 173
watchers: 0
contributors: 61
recentReleases: 0
createdAt: "2026-03-31T23:22:24Z"
lastCommitAt: "2026-11-30T19:21:12Z"
lastReleaseAt: "2026-07-21T06:09:26Z"
status: "thriving"
tags: []
healthScore: 99
undervaluedScore: 36
maintainers: ["willkill07", "mnajafian-nv", "bbednarski9"]
openGraphImageUrl: "https://opengraph.githubassets.com/9d8aedfc39b1d15ae726613f9916fa1fd9cf421a3d6d9cdc55f30d577bc4e135/NVIDIA/NeMo-Relay"
discussionCount: 4
---

# NVIDIA NeMo Relay

NVIDIA NeMo Relay is a library that wraps your agents' model and
tool calls so you can observe, control, and tune them, without rewriting the
agent stack you already have.

- **See every agent run.** Capture model calls, tool calls, turns, and subagents
  from Hermes Agent, Claude Code, Codex, OpenClaw, LangChain, Google ADK, or
  your own code as one event stream, then export it as raw events,
  trajectories, OpenTelemetry, or OpenInference.
- **Enforce policy at the call.** Middleware and guardrails can block,
  sanitize, redact, or rewrite a tool or model call before it runs, not after
  the fact.
- **Keep the stack you have.** Relay attaches to supported agents and
  frameworks through the Relay CLI or maintained integrations, and to your own
  code through SDKs for Python, Node.js, and Rust.
- **Extend it with plugins.** Turn on built-in observability, PII redaction, model pricing, resource metrics, and adaptive tuning from one `plugins.toml` file, or build your own exporters, middleware, and policies as custom plugins.
