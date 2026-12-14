---
repo: "askrid/wye"
name: "wye"
description: "LLM gateway without bloat"
readmeQualityOk: true
url: "https://github.com/askrid/wye"
homepage: "https://askrid.github.io/wye/"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["claude-code", "codex", "llm-gateway", "rust", "ai-gateway", "anthropic", "llm-proxy", "openai"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-10-27T12:51:19Z"
lastCommitAt: "2026-11-14T10:38:40Z"
lastReleaseAt: "2026-11-12T12:55:26Z"
status: "quiet"
tags: ["solo_builder", "hidden_gem"]
healthScore: 58
undervaluedScore: 58
maintainers: ["askrid"]
openGraphImageUrl: "https://opengraph.githubassets.com/b366b919beda6a3edb7514722053c9f4d4c4c50bd61965a01512c7965c974f2a/askrid/wye"
---

# <img src="https://raw.githubusercontent.com/askrid/wye/HEAD/site/assets/icon-dither.svg" alt="" width="36" align="absmiddle"> Wye

**LLM gateway without bloat.**

One small, stateless binary and one TOML file, under a millisecond per request ([p99 on c7i.4xlarge](#performance)), with the features a gateway needs and no more. It passes Anthropic Messages, OpenAI Responses, and OpenAI Chat Completions through untranslated.

## Quick start

The first release, 0.1.0 ([status](#status)).

```bash
curl -LsSf https://github.com/askrid/wye/releases/latest/download/wye-installer.sh | sh
```

Or with Rust:

```bash
cargo install --git https://github.com/askrid/wye --tag v0.1.0 wye --locked
```

Write a config and run the gateway in the background; neither needs a key, and the service install shows what it sets up before it asks:

```bash
wye init
wye service install
```

Then use Claude Code as usual, and see what went through:

```bash
wye claude
wye report
```
