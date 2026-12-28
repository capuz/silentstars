---
repo: "light-speak/luxo"
name: "luxo"
description: "Build APIs at the speed of light"
readmeQualityOk: true
url: "https://github.com/light-speak/luxo"
language: "Go"
languages: ["Go"]
languagePcts: [79]
stars: 16
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-04-02T15:40:13Z"
lastCommitAt: "2026-12-28T12:12:57Z"
lastReleaseAt: "2026-12-17T15:37:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 53
maintainers: ["light-speak"]
openGraphImageUrl: "https://opengraph.githubassets.com/d4f1889def9897bf96f4c2951f8383d17b25fe3146cca95c81b8c243bac0514e/light-speak/luxo"
---

## From a client call to SQL

A task card shows a title and an ID. The detail view also shows whether the task is done. Define `Todo` once in a `.luxo` file and use the same generated API for both views.

```ts
import { LuxoClient } from './generated/client.js'

const client = LuxoClient.create('http://localhost:8080/luvia')
const todo = await client.getTodo({ id: 1n, $select: 'id,title' })
console.log(todo)
```

The Go handler uses the TypeScript client's `$select` to build the SQL. For the model below, PostgreSQL selects just two columns.

```sql
SELECT "id", "title" FROM "todos" WHERE "id" = $1 LIMIT $2
```

Add `done` to `$select` and it appears in both the query and the response. If server logic needs extra columns, Luxo reads them without adding them to the response.

## Quick start

You’ll need **64-bit Go 1.27.4+** and **PostgreSQL**.
