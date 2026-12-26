---
repo: "magichourhq/magic-hour-node"
name: "magic-hour-node"
description: "Node.js library for the Magic Hour API."
readmeQualityOk: true
url: "https://github.com/magichourhq/magic-hour-node"
homepage: "https://docs.magichour.ai"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["magic-hour-sdk", "ai-audio", "ai-image", "ai-video", "generative-ai", "nodejs", "typescript", "face-swap", "image-to-video", "text-to-video"]
stars: 18
forks: 4
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2024-11-09T23:29:30Z"
lastCommitAt: "2026-12-26T20:39:02Z"
lastReleaseAt: "2024-11-30T22:20:18Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 72
maintainers: ["magic-hour-sdk-bot[bot]", "davidhu2000", "runshouse"]
openGraphImageUrl: "https://opengraph.githubassets.com/87ad5495b622f66d1d37cb93ab2963ef334b3cb3ebd1253428ab2d6940738fb5/magichourhq/magic-hour-node"
---

# Magic Hour Node SDK

The Magic Hour Node SDK provides convenient access to the Magic Hour API via server-side TypeScript or JavaScript.

## Documentation

For full documentation of all APIs, please visit https://docs.magichour.ai

If you have any questions, please reach out to us via [discord](https://discord.gg/JX5rgsZaJp).

## Install

```
npm install magic-hour
```

## Usage

[Generate an API key](https://magichour.ai/developer), then save this as `quickstart.mjs`:

```ts
import { Client } from "magic-hour";

const client = new Client({ token: process.env.API_TOKEN });
const response = await client.v1.textToVideo.generate(
  {
    name: "Text to Video quickstart",
    model: "minimax-h3",
    resolution: "480p",
    aspectRatio: "16:9",
    endSeconds: 5,
    style: { prompt: "a dog running through a meadow" },
  },
  {
    waitForCompletion: true,
    downloadOutputs: true,
    downloadDirectory: ".",
  },
);

console.log(`Project ID: ${response.id}`);
console.log(`Status: ${response.status}`);
console.log(`Downloaded files: ${response.downloadedPaths}`);
```

Run it. The video is saved in the current directory:

```sh
API_TOKEN="your-api-key" node quickstart.mjs
```
