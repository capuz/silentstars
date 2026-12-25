---
repo: "betterlib/typescript-bridge"
name: "typescript-bridge"
description: "Build on the newest TypeScript. Keep supporting every older one. Like Babel, but for the TypeScript compiler API instead of syntax."
readmeQualityOk: true
url: "https://github.com/betterlib/typescript-bridge"
homepage: "https://www.npmjs.com/package/typescript-bridge"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [85]
topics: ["adapter", "backward-compatibility", "compatibility", "compiler-api", "developer-tools", "diagnostics", "nodejs", "static-analysis", "tsconfig", "tsgo"]
stars: 11
forks: 8
openIssues: 48
closedIssues: 54
watchers: 0
contributors: 9
recentReleases: 8
createdAt: "2026-12-21T05:21:21Z"
lastCommitAt: "2026-12-25T03:51:33Z"
lastReleaseAt: "2026-12-24T16:05:21Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 91
undervaluedScore: 64
maintainers: ["otnc", "jay23606", "moka-qiita"]
openGraphImageUrl: "https://opengraph.githubassets.com/7bcc428bd391170d43b85979bfe5d8b391a74ec8fa73422e158294af7e1df4ba/betterlib/typescript-bridge"
---

typescript-bridge is like Babel, but for the TypeScript compiler API instead of syntax. Write your tool against the TypeScript 7.1 API once, and it runs on the older versions your users have installed. The bridge adapts the API at run time and never transforms source code.

## Install

```sh
npm install typescript-bridge
```

## Usage

This prints the type errors of a project the way `tsc` does:

```ts
import { API, formatDiagnosticsWithColorAndContext } from 'typescript-bridge/sync'

using api = new API({ cwd: process.cwd() })
const { fileNames, options } = api.parseConfigFile('tsconfig.json')
using program = api.createProgram(fileNames, options)

console.log(formatDiagnosticsWithColorAndContext(program.getSemanticDiagnostics(), program))
```

`formatDiagnostics` prints them without colors and source lines. To use the errors as data, read `fileName`, `startPosition`, `code` and `text` of each diagnostic, which have the same shape on every version.

The bridge loads `typescript` from your project and picks a backend for its version:
