---
repo: "osovv/vv-opencode"
name: "vv-opencode"
description: "An opinionated agentic development layer for OpenCode — spec-first when it matters, review-driven execution, portable model roles, safer tools, and long-run safety."
readmeQualityOk: true
url: "https://github.com/osovv/vv-opencode"
homepage: "https://www.npmjs.com/package/@osovv/vv-opencode"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["ai-agent", "bun", "cli", "guardian", "opencode", "plugins", "typescript", "workflow", "agent-workflow", "prompt-engineering"]
stars: 18
forks: 5
openIssues: 17
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-04-06T09:56:12Z"
lastCommitAt: "2026-12-12T21:28:47Z"
lastReleaseAt: "2026-06-16T15:11:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 82
undervaluedScore: 47
maintainers: ["osovv"]
openGraphImageUrl: "https://opengraph.githubassets.com/be8f87ea263d7d638d542925bf3a345c3cb03f29ff28964cb9a2cd9106573872/osovv/vv-opencode"
---

# @osovv/vv-opencode

**An OpenCode integration for native agents, independent review, portable model roles and safer tools.** The `vvoc` CLI sets up eleven server plugins, a TUI extension and two OpenCode-specific skills.

Use VVOC directly from a conversation, with a plan you supply, or alongside a workflow you manage separately. No external skill collection is required.

For long tasks, [context management](https://github.com/osovv/vv-opencode/blob/HEAD/docs/plugins.md#context-management) provides a working directory outside Git and keeps earlier tool results stable between checkpoints. **Starting with 3.0.0-rc.5, enabled sessions can incur background charges after upgrade:** VVOC supplies model-aware defaults for native warming and automatically evaluates idle compaction. No setup is required. See [timing and opt-outs](https://github.com/osovv/vv-opencode/blob/HEAD/docs/plugins.md#automatic-cache-policy).

> This guide describes VVOC 3.0. Check the current npm tags before installing.
> Coming from [2.14.2](https://github.com/osovv/vv-opencode/tree/v2.14.2)?
> Read [what changes when upgrading](#upgrading-from-vvoc-2x-to-30).
