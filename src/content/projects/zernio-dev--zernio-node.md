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
stars: 47
forks: 13
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-01-15T16:14:29Z"
lastCommitAt: "2026-12-28T14:38:50Z"
lastReleaseAt: "2026-02-04T15:40:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 56
maintainers: ["github-actions[bot]", "mikipalet"]
openGraphImageUrl: "https://opengraph.githubassets.com/0336d167b0a8784bb980550b82ce1111b6bfe7aec98a6ab65cdbd869af70840e/zernio-dev/zernio-node"
---

The official Node.js SDK for the [Zernio API](https://zernio.com). We provide marketing infrastructure for products and agents: posting, DMs and comments inbox, ads, analytics, white-label creator campaigns, SMS/WhatsApp/calls and conversions, through one API and MCP.

## Installation

```bash
npm install @zernio/node
```

## Quick Start

Set `ZERNIO_API_KEY` in your environment. Save each TypeScript example as a separate `.mts` file and run it with `npx tsx example.mts`. This example saves a draft for a connected X account. The v2 client returns each response body directly.

```typescript
import Zernio from '@zernio/node';

const zernio = new Zernio();
const page = await zernio.v2.accounts.listAccounts({
  query: { platform: 'twitter', status: 'connected', excludeHidden: true },
});
const account = page.data.find(a => !a.needsReconnection && a.platformStatus === 'active');
if (!account) throw new Error('Connect an X account first');

const post = await zernio.v2.posts.createPost({
  body: {
    content: 'Hello from Zernio!',
    platforms: [{ platform: 'twitter', accountId: account.id }],
    isDraft: true,
  },
});
console.log(post.id, post.status);
```
