---
repo: "zernio-dev/zernio-node"
name: "zernio-node"
description: "Official Node.js SDK for Zernio: posting, inbox, ads, analytics, SMS/WhatsApp/calls and conversions"
readmeQualityOk: true
url: "https://github.com/zernio-dev/zernio-node"
homepage: "https://zernio.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 45
forks: 11
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-01-15T16:14:29Z"
lastCommitAt: "2026-12-09T17:08:13Z"
lastReleaseAt: "2026-02-04T15:40:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 55
maintainers: ["github-actions[bot]", "mikipalet"]
openGraphImageUrl: "https://opengraph.githubassets.com/b57b6285d2708cd261511feb27d7df586aef176b75326a9860576fe274c66d79/zernio-dev/zernio-node"
---

The official Node.js SDK for the [Zernio API](https://zernio.com). Zernio is marketing infrastructure for agents: posting, DMs and comments inbox, ads, analytics, SMS/WhatsApp/calls and conversions, through one API and MCP.

## Installation

```bash
npm install @zernio/node
```

## Quick Start

```typescript
import Zernio from '@zernio/node';

const zernio = new Zernio(); // Uses ZERNIO_API_KEY env var

// Publish to multiple platforms with one call
const { data: post } = await zernio.posts.createPost({
  body: {
    content: 'Hello world from Zernio!',
    platforms: [
      { platform: 'twitter', accountId: 'acc_xxx' },
      { platform: 'linkedin', accountId: 'acc_yyy' },
      { platform: 'instagram', accountId: 'acc_zzz' },
    ],
    publishNow: true,
  },
});

console.log(`Published to ${post.platforms.length} platforms!`);
```

## Configuration

```typescript
const zernio = new Zernio({
  apiKey: 'your-api-key', // Defaults to process.env['ZERNIO_API_KEY']
  baseURL: 'https://zernio.com/api',
  timeout: 300000,
  fetch: myFetch, // optional, wraps every request
});
```

A per-call `signal` overrides `timeout`, and a timed-out call rejects with a `TimeoutError`.
