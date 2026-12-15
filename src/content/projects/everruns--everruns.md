---
repo: "everruns/everruns"
name: "everruns"
description: "Open source Rust framework and durable runtime for AI agents. MIT"
readmeQualityOk: true
url: "https://github.com/everruns/everruns"
homepage: "https://everruns.com/"
language: "Rust"
languages: ["Rust"]
languagePcts: [76]
topics: ["agents", "ai", "ai-agents", "harness", "agent", "agent-framework", "agent-orchestration", "mcp", "rust", "rust-lang"]
stars: 76
forks: 7
openIssues: 0
closedIssues: 19
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2025-12-14T00:12:17Z"
lastCommitAt: "2026-12-15T23:25:27Z"
lastReleaseAt: "2026-03-12T15:05:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 51
maintainers: ["chaliy", "everruns-housekeeping[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/311d1ccb899755153693a3a29aac31bdb40fafa88734f2e71e80ca5b6cdb3bc5/everruns/everruns"
---

# Everruns

**Build capable AI agents in Rust. Run them on your own machines.**

Everruns is an open-source framework and durable runtime for AI agents in Rust.
Define agents, attach models and typed tools, run multi-turn sessions, and
observe execution through one application-facing API.

It is a free, non-commercial project by [Mykhailo Chalyi](https://chaliy.name)
and contributors, pre-1.0, and part of the
[Everruns community ecosystem](https://everruns.com/projects/) of open-source
AI projects. There is no company behind it and no paid edition. Talk to us on
[Discord](https://everruns.com/discord/everruns).

Use the framework in your application. When you need a shared runtime, run the
Everruns platform yourself on your machine, a server or Kubernetes.

[Build with the framework](https://everruns.com/docs/framework/quickstart/) · [Run it yourself](https://everruns.com/docs/getting-started/introduction/#self-hosted) · [Read the docs](https://everruns.com/docs/framework/)

## Build an agent

Add the application-facing crate:

```bash
cargo add everruns --features openai
cargo add tokio --features macros,rt-multi-thread
export OPENAI_API_KEY=sk-...
```
