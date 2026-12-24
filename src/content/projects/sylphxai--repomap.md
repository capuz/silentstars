---
repo: "SylphxAI/repomap"
name: "repomap"
description: "Local code intelligence for AI agents. Share snapshots, pinpoint edits and check callers before CI."
readmeQualityOk: true
url: "https://github.com/SylphxAI/repomap"
homepage: "https://sylphxai.github.io/repomap/"
language: "Rust"
languages: ["Rust"]
languagePcts: [76]
topics: ["ai-agents", "mcp", "rust", "developer-tools", "local-first", "model-context-protocol", "code-graph", "call-graph", "claude-code", "code-intelligence"]
stars: 21
forks: 2
openIssues: 1
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-07-09T03:05:50Z"
lastCommitAt: "2026-12-24T12:27:35Z"
lastReleaseAt: "2026-09-25T09:51:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 43
maintainers: ["shtse8"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1294577856/02effb61-503a-4372-93bf-341335ffd0fa"
discussionCount: 1
---

# RepoMap 2.0

<strong>Local code intelligence for AI agents. Share snapshots, pinpoint edits and check callers before CI.</strong>

One Rust binary · Six read-only MCP tools · No API key · MIT

```bash
npx -y @sylphx/repomap setup
```

[**Live demo**](https://sylphxai.github.io/repomap/demo) · [Docs](https://sylphxai.github.io/repomap/) · [Quickstart](https://github.com/SylphxAI/repomap#quickstart) · [Tools](https://github.com/SylphxAI/repomap#what-your-agent-gets) · [Graph UI](https://github.com/SylphxAI/repomap#the-graph-ui) · [Benchmarks](https://sylphxai.github.io/repomap/benchmarks) · [Compare](https://github.com/SylphxAI/repomap#how-it-compares)

[**Release 2.0.0**](https://github.com/SylphxAI/repomap/releases/tag/v2.0.0) · [Upgrade from 1.x](https://sylphxai.github.io/repomap/guide/migrate)

## What's new in 2.0

**Build one index for many agents.** On Django, 64 processes used **888 MiB of private memory** with a shared snapshot, down from 8,643 MiB on v1.11.0. Each process sees its own checkout’s edits. No shared daemon is required.
