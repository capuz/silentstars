---
repo: "lobu-ai/lobu"
name: "lobu"
description: "Open-source context layer and ontology for AI agents. Connect your company's tools and data, then define entities, relationships, segments, and metrics once so every agent reads them the same way. Shared permission-aware memory, live tools, approvals, and durable Automations."
readmeQualityOk: true
url: "https://github.com/lobu-ai/lobu"
homepage: "https://lobu.ai"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["agent", "agent-infrastructure", "agent-memory", "ai-agents", "knowledge-graph", "mcp", "model-context-protocol", "multi-agent", "self-hosted", "slack-bot"]
stars: 254
forks: 37
openIssues: 36
closedIssues: 378
watchers: 1
contributors: 41
recentReleases: 0
createdAt: "2025-07-27T03:49:12Z"
lastCommitAt: "2026-12-29T12:55:31Z"
lastReleaseAt: "2026-02-20T04:51:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 42
maintainers: ["buremba"]
openGraphImageUrl: "https://opengraph.githubassets.com/79f70917c82ccd0d367cd5a185a60d51fc1a4f99cb307b076c797f5807770318/lobu-ai/lobu"
discussionCount: 3
---

# Lobu

**Open-source context layer and ontology for AI agents.** Connect your company's tools and data, define entities, relationships, segments, and metrics once, and every agent reads them the same way.

[Website](https://lobu.ai) · [Docs](https://lobu.ai/getting-started/) · [MCP endpoint](https://lobu.ai/mcp/) · [Benchmarks](https://github.com/lobu-ai/agent-memory-benchmark) · [Blog](https://lobu.ai/blog/)

The work stays; your agents can change.

Jira says Tuesday. Slack says Thursday. [Watch how Lobu helps two agents agree on a launch date](https://youtu.be/0L3WC-KIVnY) (90 seconds).

## Quickstart

Connect Lobu to the agent you already use:

```bash
npx @lobu/cli@latest connect claude-code
```

Codex, OpenCode, and any MCP client work the same way; the hosted endpoint is `https://lobu.ai/mcp` (OAuth). Complete sign-in, connect the sources you want to share, then ask from Claude Code, Codex, or ChatGPT:

> What did we decide about enterprise onboarding, and what changed since the last release?
