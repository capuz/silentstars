---
repo: "marmeladema/Giskard"
name: "Giskard"
description: "Self-hosted web UI for Codex CLI and other agentic coding CLIs. One Rust binary, no npm/Node."
readmeQualityOk: true
url: "https://github.com/marmeladema/Giskard"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
topics: ["axum", "codex", "coding-agent", "llm-agents", "rust", "self-contained", "tokio", "web-ui"]
stars: 5
forks: 1
openIssues: 3
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-06T16:26:19Z"
lastCommitAt: "2026-11-30T19:27:38Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 48
maintainers: ["claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c9d0f5b33499484f6599643d356dd1d1c0a3fdb9d035ea3460963bbd6020a37/marmeladema/Giskard"
---

# Giskard

**Giskard is a self-hosted web UI for agentic coding CLIs.** It runs on your own machine — no cloud,
no account — managing projects and durable conversation threads, streaming the agent's work to your
browser in real time, and visualizing file diffs, referenced source, and token usage.

It ships as a **single self-contained Rust binary**: the whole UI is compiled in, with no npm/Node
and no separate assets to build or serve. Drop it on a machine, point it at a data directory, and run.

> The authoritative design document is [`specs/giskard-specification.md`](https://github.com/marmeladema/Giskard/blob/HEAD/specs/giskard-specification.md).
> This README is the practical setup/usage guide and must be kept in sync with the code (see
> [AGENTS.md](https://github.com/marmeladema/Giskard/blob/HEAD/AGENTS.md)).

---

## Screenshots

The browser UI in its default **Professional (IDE)** theme: a sidebar of projects and durable
threads on the left, the agent's live-streaming transcript in the center, and a composer with
per-turn mode/model controls and context-usage tracking. The layout collapses to a single column
with a slide-in drawer on mobile.

**Desktop**

**Mobile**
