---
repo: "webmate-io/webmate-sdk-js-samples"
name: "webmate-sdk-js-samples"
description: "Sample projects using the webmate TypeScript and JavaScript SDKs"
readmeQualityOk: true
url: "https://github.com/webmate-io/webmate-sdk-js-samples"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["sdk", "javascript-sdk", "samples", "webmate"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2019-07-15T21:39:07Z"
lastCommitAt: "2026-12-07T10:29:03Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 76
undervaluedScore: 59
maintainers: ["aschlosser-tf", "dependabot[bot]", "bkarthein"]
openGraphImageUrl: "https://opengraph.githubassets.com/57419ec76e7e8d20f0d0ab1aa3a1a5c373abbeee3a0b346db2c85400d40f97bd/webmate-io/webmate-sdk-js-samples"
---

# webmate TypeScript and JavaScript SDK Samples <img src="https://avatars.githubusercontent.com/u/13346605" alt="webmate logo" width="28"/>

This repository contains examples of how to use the official [webmate TypeScript and JavaScript SDK](https://github.com/webmate-io/webmate-sdk-js).

## Setup

Use Node.js 20 or later. From the repository root, install the locked dependencies.

```bash
npm ci
```

The live samples use the API key, project ID, and endpoints configured in
[`src/credentials.ts`](https://github.com/webmate-io/webmate-sdk-js-samples/blob/HEAD/src/credentials.ts). Set the credentials in your local
checkout before running the live tests.

Run `npm run build` to compile the TypeScript examples from `src/` to `test/`.
This build works with the placeholder credentials.

## Samples

`npm test` builds the examples and runs the Mocha, Cucumber, and Protractor
suites against your webmate project. To run a specific suite, use the commands
below from the repository root.
