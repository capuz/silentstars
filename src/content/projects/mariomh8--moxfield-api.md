---
repo: "MarioMH8/moxfield-api"
name: "moxfield-api"
description: "A JavaScript library for https://moxfield.com written in TypeScript."
readmeQualityOk: true
url: "https://github.com/MarioMH8/moxfield-api"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["bun", "magic-the-gathering", "moxfield", "mtg", "typescript"]
stars: 23
forks: 6
openIssues: 8
closedIssues: 226
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-04-15T07:46:40Z"
lastCommitAt: "2026-12-25T10:56:57Z"
lastReleaseAt: "2025-05-29T15:11:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 65
maintainers: ["MarioMH8", "renovate[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/966620295/f137e160-f014-421d-8a10-ac58bd3e9094"
discussionCount: 1
---

moxfield-api

  A JavaScript library for <a href='https://moxfield.com' target='_blank'>moxfield.com</a> written in TypeScript.

## Table of Contents

- [Installation](#installation)
- [Documentation](#documentation)
- [Contributing](#contributing)

## Installation

```bash
npm install --save moxfield-api
```

**Using bun**

```bash
bun add moxfield-api
```

The default entrypoint has no dependencies. To validate every response against
the published types, install the optional `zod` peer and import
`moxfield-api/strict`:

```bash
npm install --save moxfield-api zod
```

```typescript
import MoxfieldApi from 'moxfield-api/strict';

const api = new MoxfieldApi();
```

The same optional `zod` peer also backs `moxfield-api/schemas`, which exports
the input and output Zod schemas and their generated types:

```typescript
import { DeckCreateOptionsSchema, DeckListSchema } from 'moxfield-api/schemas';

const creation = DeckCreateOptionsSchema.safeParse({ format: 'commander', name: 'Deck', visibility: 'public' });
const response = DeckListSchema.safeParse({});
```
