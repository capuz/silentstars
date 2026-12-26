---
repo: "idempot-dev/idempot-js"
name: "idempot-js"
description: "Idempotency middleware for Express, Fastify and Hono"
readmeQualityOk: true
url: "https://github.com/idempot-dev/idempot-js"
homepage: "https://js.idempot.dev"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [96]
topics: ["express", "express-middleware", "fastify", "hono", "idempotency", "idempotency-key", "idempotent", "javascript", "middleware"]
stars: 12
forks: 2
openIssues: 33
closedIssues: 94
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-15T19:13:02Z"
lastCommitAt: "2026-12-26T20:40:51Z"
lastReleaseAt: "2026-04-04T09:26:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 95
undervaluedScore: 62
maintainers: ["mroderick"]
openGraphImageUrl: "https://opengraph.githubassets.com/fa6d5ae71c74773ff3a87af681a028bcd2a91039c54ec482c4ddbb60a0fe6388/idempot-dev/idempot-js"
fundingLinks: ["GITHUB:https://github.com/mroderick", "THANKS_DEV:https://thanks.dev/gh/mroderick"]
---

# idempot

Idempotency middleware for Hono, Express, and Fastify.

## Features

- Implements the IETF draft [draft-ietf-httpapi-idempotency-key-header-07](https://datatracker.ietf.org/doc/html/draft-ietf-httpapi-idempotency-key-header-07). 13 of the 49 scenarios in the published spec suite are traced to the draft; the other 36 cover behaviour it leaves open, such as recording and replaying responses
- Request fingerprinting for conflict detection
- Built-in resilience: retries, timeouts, circuit breaker
- Modular packages reduce install time and dependencies

## TypeScript Support

This library uses JavaScript with JSDoc comments for type information. Each package ships `.d.ts` declaration files generated from the JSDoc-annotated source.
TypeScript picks them up automatically via the `types` field in each `package.json`.

```typescript
import { idempotency } from "@idempot/hono-middleware";
```

The declarations are generated at publish time to ensure types match the published version.
