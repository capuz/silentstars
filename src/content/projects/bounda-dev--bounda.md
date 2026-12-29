---
repo: "bounda-dev/bounda"
name: "bounda"
description: "Event sourcing and CQRS for TypeScript without the ceremony"
readmeQualityOk: true
url: "https://github.com/bounda-dev/bounda"
homepage: "https://bounda.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["cqrs", "event-sourcing", "typescript", "cloudflare-workers", "crypto-shredding", "ddd", "domain-driven-design", "durable-objects", "event-store", "gdpr"]
stars: 8
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-18T21:04:07Z"
lastCommitAt: "2026-12-29T13:39:41Z"
lastReleaseAt: "2026-09-21T20:43:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 40
maintainers: ["benatespina", "renovate[bot]", "bounda-release[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1376432131/da895b57-b3cb-45d5-ab78-a080157e510c"
discussionCount: 0
---

Most apps save the latest state and lose how they got there. Bounda stores every change as an event,
builds your tables from them and keeps personal data sealed inside. You write small files, every type
is inferred, and it runs on one PostgreSQL or SQLite database, with no broker.

```bash
npm create bounda@latest my-app
```

## What the history gives you

### A production failure becomes a test on your machine

```bash
bounda reproduce 019a0c4e-3c9e-7a1b-9f1e-2b3c4d5e6f70 --output tests/overdrawn.test.ts
```

A handler gave up in production. This captures the events it read and writes a test that fails the
same way, with every value you marked personal replaced.
[How it works →](https://docs.bounda.dev/guides/reproducing-a-failure/)

### New questions get answers from day one

```ts
// app/read/my-orders/projections/order/order-placed.ts
import type { Projection } from "./+types/order-placed";

export const project = async ({ event, table }: Projection.Args) => {
  await table.insert({
    orderId: event.aggregateId,
    customerId: event.payload.customerId,
    status: "placed",
    total: event.payload.total,
  });
};
```
