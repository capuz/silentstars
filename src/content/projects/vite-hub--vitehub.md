---
repo: "vite-hub/vitehub"
name: "vitehub"
description: "Agents for any host, composed with server primitives through one Vite plugin."
readmeQualityOk: true
url: "https://github.com/vite-hub/vitehub"
homepage: "https://vitehub.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["agent-framework", "agent-harness", "ai-agents", "ai-sdk", "background-jobs", "cloudflare-workers", "cron", "mcp", "netlify", "nitro"]
stars: 58
forks: 6
openIssues: 2
closedIssues: 241
watchers: 0
contributors: 9
recentReleases: 6
createdAt: "2026-04-12T08:35:50Z"
lastCommitAt: "2026-12-18T14:51:00Z"
lastReleaseAt: "2026-11-26T11:41:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 50
maintainers: ["onmax", "iPLAYCAFE-dev", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9b7a08c8ea57bb97e1d3ba88a833a492be20bfcd17833bec51b8e66a48bf3909/vite-hub/vitehub"
---

The server layer for Vite apps. Databases, storage, queues, workflows, and more.<br>
  Use one API in your app and deploy it to your choice of cloud.

  ·
  ·

## Server Primitives

Use each primitive alone, or use them together in one app.

## Write once, deploy anywhere

```ts
// server/api/settings.get.ts
import { defineEventHandler } from "nitro/h3";
import { kv } from "vite-hub/kv";

export default defineEventHandler(async () => {
  const [error, settings] = await kv.get("settings");
  if (error) throw error;
  return settings;
});
```

This route does not change between hosts. The host selects the provider:
