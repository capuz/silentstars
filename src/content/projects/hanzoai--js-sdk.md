---
repo: "hanzoai/js-sdk"
name: "js-sdk"
description: "Hanzo AI SDK for TypeScript/JavaScript — agents, cloud, inference."
readmeQualityOk: true
url: "https://github.com/hanzoai/js-sdk"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["ai-infrastructure", "api-client", "javascript", "sdk", "typescript"]
stars: 5
forks: 3
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 9
recentReleases: 0
createdAt: "2025-03-26T23:14:23Z"
lastCommitAt: "2026-12-27T10:33:48Z"
lastReleaseAt: "2026-06-25T22:22:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 97
undervaluedScore: 89
maintainers: ["zeekay", "bewfordq", "axhc100"]
openGraphImageUrl: "https://opengraph.githubassets.com/52a6889dd402d071608afd1d1aba1b209d31f909dfc0196bf420772b75f0f176/hanzoai/js-sdk"
fundingLinks: ["GITHUB:https://github.com/hanzoai"]
---

# hanzoai

TypeScript client for the [Hanzo API](https://api.hanzo.ai), generated from the
API's own OpenAPI document, with budget, policy, audit, search, kb and graph
written over it by hand.

## Install

```bash
npm i hanzoai
```

Types are included. `axios` is the only dependency.

`Client` and the six capabilities below ship in every 8.x release from 8.5.158.

## Quickstart

`GET /v1/models` needs no credential, so this runs before you have one. Save it
as `quickstart.mjs` and run `node quickstart.mjs`:

```js
import { AiApi, Configuration } from 'hanzoai';

const ai = new AiApi(new Configuration({ basePath: 'https://api.hanzo.ai' }));
const { data } = await ai.getModels();

console.log(`${data.data.length} models`);
for (const m of data.data.slice(0, 5)) console.log(`  ${m.id}`);
```

From CommonJS, `require('hanzoai')` returns the same classes.

Calls without a valid credential are limited per address in 8-hour windows.
Past the limit the answer is `429`, which arrives as an `AxiosError` with
`err.response.status` set.
