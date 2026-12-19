---
repo: "christopher-buss/jest-roblox-cli"
name: "jest-roblox-cli"
description: "roblox cli for running jest"
readmeQualityOk: true
url: "https://github.com/christopher-buss/jest-roblox-cli"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["jest", "roblox", "tdd", "test"]
stars: 39
forks: 7
openIssues: 0
closedIssues: 9
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-17T12:51:22Z"
lastCommitAt: "2026-12-19T16:45:57Z"
lastReleaseAt: "2026-04-15T22:33:50Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 95
undervaluedScore: 49
maintainers: ["christopher-buss"]
openGraphImageUrl: "https://opengraph.githubassets.com/020663bc90ebe7fdb3051cd6ca749ddb81863be8813ab03f5f66dc30a2496431/christopher-buss/jest-roblox-cli"
fundingLinks: ["GITHUB:https://github.com/christopher-buss"]
---

`@isentinel/jest-roblox` is a package used to run roblox-ts and Luau tests
inside Roblox and get the results in your terminal.

## Features

- Runs roblox-ts and pure Luau tests.
- Maps Luau errors back to the lines of your `.ts` files.
- Collects code coverage, with thresholds and Istanbul reporters.
- Runs in a hidden Studio it starts itself, in Open Cloud, or in a Studio you
  have open.
- Runs every package of a monorepo in one command.
- Runs only the tests that reach the files you changed.
- Runs TypeScript and Luau type tests on your machine.
- Prints results for people, for AI agents, as JSON, or as GitHub Actions
  annotations.
- Shows each step of a run as it happens, so a slow upload does not look stuck.

> **Note**
>
> Source maps and coverage for roblox-ts projects need a compiler that writes
> `.luau.map` files:
> [sloptor](https://github.com/howmanyslop/sloptor) or
> [@isentinel/roblox-ts](https://npmx.dev/package/@isentinel/roblox-ts).

## Install

The npm package needs Node.js 26 or later.

```bash
npm install -D @isentinel/jest-roblox
```

A run also needs these tools:
