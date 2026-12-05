---
repo: "christopher-buss/eslint-config"
name: "eslint-config"
description: "iSentinel's ESLint config preset for TypeScript and roblox-ts"
readmeQualityOk: true
url: "https://github.com/christopher-buss/eslint-config"
homepage: "https://beamish-daffodil-b0f61d.netlify.app/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["eslint", "eslint-config", "roblox", "roblox-ts"]
stars: 12
forks: 2
openIssues: 28
closedIssues: 57
watchers: 0
contributors: 69
recentReleases: 0
createdAt: "2023-12-05T22:39:15Z"
lastCommitAt: "2026-12-05T19:35:14Z"
lastReleaseAt: "2024-08-04T14:41:47Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 93
undervaluedScore: 72
maintainers: ["christopher-buss", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/cddb2518546ff9242c015ee3a70b664376214964c08a4a136592b4e3fc5413f3/christopher-buss/eslint-config"
---

# @isentinel/eslint-config

## Usage

### Starter Wizard

We provided a CLI tool to help you set up your project, or migrate from the
legacy config to the new flat config with one command.

### Example Usage

For an existing template that already has this config setup, please refer to the
[roblox-ts template](https://github.com/christopher-buss/roblox-ts-project-template)
repository. This includes all necessarily files and configurations to get you up
and running.

```bash
npx @isentinel/eslint-config@latest
```

### Manual Install

If you prefer to set up manually:

```bash
pnpm i -D eslint @isentinel/eslint-config
```

### Create config file

With [`"type": "module"`](https://nodejs.org/api/packages.html#type) in
`package.json` (recommended):

```ts
// eslint.config.ts
import isentinel from "@isentinel/eslint-config";

export default isentinel();
```

`@isentinel/eslint-config/eslint` is an explicit alias of the root export, for
symmetry with `@isentinel/eslint-config/oxlint`:

```ts
// eslint.config.ts
import { isentinel } from "@isentinel/eslint-config/eslint";

export default isentinel();
```
