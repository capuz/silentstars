---
repo: "volverjs/auth-vue"
name: "auth-vue"
description: "Simple OAuth 2 / OpenID Connect plugin for Vue 3."
readmeQualityOk: true
url: "https://github.com/volverjs/auth-vue"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 11
forks: 1
openIssues: 0
closedIssues: 6
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2023-02-21T08:16:11Z"
lastCommitAt: "2026-12-16T14:44:32Z"
lastReleaseAt: "2026-03-26T16:37:18Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 71
maintainers: ["alessandrobellesia", "depfu[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1996a74fa8ecfc694bb59fe2665a568b89c95ee0a406dc39b5ef2cde42d41290/volverjs/auth-vue"
---

## @volverjs/auth-vue

`oauth` `openid` `vue3` `storage`

maintained with ❤️ by

## Install

Requires Node.js 22 or newer. CommonJS consumers using `require()` need Node.js 22.12 or newer.
For development, use Node.js 26 LTS (`nvm use`) and pnpm 12.

```bash
# pnpm
pnpm add @volverjs/auth-vue

# yarn
yarn add @volverjs/auth-vue

# npm
npm install @volverjs/auth-vue --save
```

## Usage

This library exports three main classes: `OAuthClient`, `LocalStorage` and `SessionStorage` (plus the abstract `Storage` base class).

```typescript
import { LocalStorage, OAuthClient, SessionStorage } from '@volverjs/auth-vue'
```

### Storage

`LocalStorage` and `SessionStorage` provide a way to interact with the browser `localStorage` and `sessionStorage` APIs.
All the keys are scoped by the instance name, so you can use the same key name in different storages.
