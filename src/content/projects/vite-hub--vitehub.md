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
stars: 42
forks: 6
openIssues: 2
closedIssues: 219
watchers: 0
contributors: 8
recentReleases: 6
createdAt: "2026-04-12T08:35:50Z"
lastCommitAt: "2026-12-05T19:37:51Z"
lastReleaseAt: "2026-11-26T11:41:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 53
maintainers: ["onmax", "vite-hub[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ec37862cff3b432112406777f2ed07d7b19060d63ad0ead89b6d8a51fdb0245/vite-hub/vitehub"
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
import { defineEventHandler } from "h3";
import { kv } from "vite-hub/kv";

export default defineEventHandler(async () => {
  const [error, settings] = await kv.get("settings");
  if (error) throw error;
  return settings;
});
```

This route does not change between hosts. The host selects the provider:
