---
repo: "mohamadgarmabi/tanstack-fetch"
name: "tanstack-fetch"
description: "Typed fetch client for TanStack Query: returns data, throws typed FetchError, honors AbortSignal. Auth/refresh interceptors, SSR, SSE, WebSocket, upload, tRPC, DevTools. React, Vue/Nuxt, Solid, Svelte, Angular. 3.97KB core."
readmeQualityOk: true
url: "https://github.com/mohamadgarmabi/tanstack-fetch"
homepage: "https://mohamadgarmabi.github.io/tanstack-fetch/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [58]
topics: ["angular", "api-client", "axios-alternative", "devtools", "fetch", "http-client", "interceptors", "nextjs", "nuxt", "react"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2026-09-08T15:16:43Z"
lastCommitAt: "2026-12-07T14:05:41Z"
lastReleaseAt: "2026-11-14T07:37:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 63
maintainers: ["mohamadgarmabi", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1361550680/98fd56ee-f890-48bc-8b45-fc0f936308ef"
discussionCount: 1
---

# tanstack-fetch

**The fetch client that speaks `queryFn`.** Returns data. Throws typed errors. Respects `AbortSignal`.

> Independent project — not an official TanStack package and not affiliated with the TanStack maintainers.

SSR · SSE · React · Vue/Nuxt · Solid · Angular · Svelte · tRPC · DevTools

## Docs

**→ [mohamadgarmabi.github.io/tanstack-fetch](https://mohamadgarmabi.github.io/tanstack-fetch/)**

Guides, API, playground, Vue/Nuxt, SSR, SSE, upload, tRPC, DevTools, [API mocking](https://mohamadgarmabi.github.io/tanstack-fetch/guide/mocking), and comparison live on the site.

## Install

```bash
npm install tanstack-fetch @tanstack/react-query
# Vue / Nuxt
npm install tanstack-fetch vue
```

```ts
import { createFetch } from 'tanstack-fetch'
import { useQuery } from '@tanstack/react-query'

const api = createFetch({ baseUrl: 'https://api.example.com' })

useQuery({
  queryKey: ['users'],
  queryFn: ({ signal }) => api.get<User[]>('/users', { signal }),
})
```
