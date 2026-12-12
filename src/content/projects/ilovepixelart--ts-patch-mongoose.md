---
repo: "ilovepixelart/ts-patch-mongoose"
name: "ts-patch-mongoose"
description: "Mongoose plugin that saves patch history (audit log) of model changes in a separate collection and emits events you can subscribe to. Mongoose 6-9."
readmeQualityOk: true
url: "https://github.com/ilovepixelart/ts-patch-mongoose"
homepage: "https://www.npmjs.com/package/ts-patch-mongoose"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [78]
topics: ["create", "db", "delete", "emit", "event", "mongo", "mongoose", "nosql", "on", "patch"]
stars: 23
forks: 5
openIssues: 0
closedIssues: 9
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2023-04-08T11:24:31Z"
lastCommitAt: "2026-12-12T21:29:04Z"
lastReleaseAt: "2023-04-11T19:16:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 68
maintainers: ["ilovepixelart", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1390b88dc7dc47f03e8a3b1f9eb23c08cc8b7fe84a421c57cbcbaadb97402149/ilovepixelart/ts-patch-mongoose"
discussionCount: 2
---

# ts-patch-mongoose

Patch history (audit log) & events plugin for mongoose

\
\
\

## Motivation

ts-patch-mongoose is a plugin for mongoose.
\
I need to track changes of mongoose models and save them as patch history (audit log) in a separate collection. Changes must also emit events that I can subscribe to and react in other parts of my application. I also want to omit some fields from patch history.

## Supports and tested with

```json
{
  "node": ">=20",
  "mongoose": ">=6.12.0 <10"
}
```

CI tests on Node.js `22.x` and `24.x` against mongoose `6.12.0` (the lowest supported), `6.13.13`, `7.8.14`, `8.24.10`, and `9.12.2`, and on `26.x` with the mongoose version the lockfile pins.

## Features

- Track changes in mongoose models
- Save changes in a separate collection as a patch history
- Emit events when a model is created, updated or deleted
- Omit fields that you don't want to track in patch history
- Subscribe to one/many types of event
- Use events or patch history or both
- Supports ESM and CommonJS

## Installation

`mongoose` is a peer dependency: install it alongside `ts-patch-mongoose`.
