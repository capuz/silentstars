---
repo: "Rouret/lyn"
name: "lyn"
description: "Lyn is a lightweight HTTP server framework for Bun"
readmeQualityOk: true
url: "https://github.com/Rouret/lyn"
homepage: "https://rouret.github.io/lyn/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 2
createdAt: "2026-01-01T20:22:21Z"
lastCommitAt: "2026-12-15T16:42:56Z"
lastReleaseAt: "2026-10-13T07:23:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 64
undervaluedScore: 68
maintainers: ["Rouret"]
openGraphImageUrl: "https://opengraph.githubassets.com/a5e01aa3d784026c6ca95024d8a685677083261c1351526f710fc8b282168028/Rouret/lyn"
---

Lyn is an all-in-one backend framework for [Bun](https://bun.sh): typed
routes, validation, Postgres, migrations and auth, already wired
together. One `bun add`, no stack to assemble.

It is made for proofs of concept, solo developers and agencies: a working,
safe API quickly, without assembling a stack first.

## Installation

```sh
bun add @rouret/lyn
```

Lyn runs on Bun only (`>= 1.3.6`) and needs TypeScript `>= 5.9`.

## Quick start

Describe your tables with the Drizzle helpers exported by `@rouret/lyn/db`:

```ts
// src/db/schema.ts
import { pgTable, text, timestamp, uuid } from "@rouret/lyn/db";

export const users = pgTable("users", {
  id: uuid().primaryKey().defaultRandom(),
  email: text().notNull().unique(),
  displayName: text(),
  createdAt: timestamp().notNull().defaultNow(),
});
```

Pass the schema to Lyn, and every handler gets a typed `db`:
