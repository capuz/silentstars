---
repo: "VisionAIx/agentrypoint"
name: "agentrypoint"
description: "Open-source CLI and MCP server that tests whether an AI agent can buy from your online store (Shopify, WooCommerce and others) in a real browser, and shows where it stops, why, and what to fix."
readmeQualityOk: true
url: "https://github.com/VisionAIx/agentrypoint"
homepage: "https://agentrypoint.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["agent-readiness", "agentic-commerce", "ai-agents", "browser-automation", "cli", "e2e-testing", "ecommerce", "llm", "llm-evaluation", "playwright"]
stars: 18
forks: 0
openIssues: 6
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-12-23T10:15:37Z"
lastCommitAt: "2026-12-28T15:04:27Z"
lastReleaseAt: "2026-12-28T13:50:22Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 41
maintainers: ["VisionAIx"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1508477235/81ea154a-b881-4734-b777-cf05dcec53a8"
discussionCount: 0
---

# AgentryPoint: test whether an AI agent can buy from your online store

**AgentryPoint is an open-source command-line tool and MCP server that tests whether an AI agent can
complete a purchase journey on your online store, and if not, shows where it stops, why, and what
to fix.** It works on a Shopify store, a WooCommerce store or any other store a browser can open.
It sends an agent through a real browser to do a task you describe, and judges the result from the
page and the store's own cart data, never from the agent's word.

## Try it

You need Node.js 24 or later. No store, no model and no key. In a new folder:

```
npm init -y
npm install agentrypoint
npx agentrypoint doctor
npx agentrypoint demo
```

> **Note**
>
> In that folder, every `npx agentrypoint` on this page runs the copy you installed. The package on
> npm is the same file as on the [release](https://github.com/VisionAIx/agentrypoint/releases) page.
