---
repo: "raihankhan-rk/bloodwright"
name: "bloodwright"
description: "Ultra-low-resource drop-in Playwright alternative built on Blood"
readmeQualityOk: true
url: "https://github.com/raihankhan-rk/bloodwright"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [84]
stars: 260
forks: 9
openIssues: 2
closedIssues: 9
watchers: 0
contributors: 3
recentReleases: 5
createdAt: "2026-12-26T14:12:38Z"
lastCommitAt: "2026-12-29T07:24:12Z"
lastReleaseAt: "2026-12-28T20:39:23Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 96
undervaluedScore: 30
maintainers: ["raihankhan-rk", "BalderSKY", "GoBloxy"]
openGraphImageUrl: "https://opengraph.githubassets.com/df9248d00d34de7654c697cc1ddbf56c5d2e2ffa062654d662cd03c2b505bd23/raihankhan-rk/bloodwright"
---

Run Playwright on Chrome, Chromium, Edge, Brave, Blood Browser, or a remote CDP endpoint.

**Stable `0.2.0`.** The Playwright adapter, `bloodwright-core/direct`, the `bloodwright test` runner, the CLI, and the MCP server are released as `bloodwright-core` on npm and `bloodwright` on PyPI. Full Playwright parity and native-driver performance have not been established; see [limitations](#limitations-and-caveats). Blood Browser is optional; it uses unaudited TLS, and its workers are not a security sandbox. Use it only with trusted fixtures and no credentials. See the [security policy](https://github.com/raihankhan-rk/bloodwright/blob/HEAD/SECURITY.md).

## Quickstart

Install a CDP-compatible browser. With Chrome or Chromium on your PATH, `engine: 'chromium'` (Python: `engine="chromium"`) selects a Chromium-family browser even if Blood Browser is installed.

**JavaScript / TypeScript**

```sh
npm install bloodwright-core playwright
```

```ts
import { chromium } from 'bloodwright-core';
const browser = await chromium.launch({ engine: 'chromium' });
// Run your Playwright code here.
await browser.close();
```
