---
repo: "rsc-kit/rsc-kit"
name: "rsc-kit"
description: "React Server Components for any JavaScript runtime — routing, streaming, server actions and build-time prerendering, with no framework or platform assumed."
readmeQualityOk: true
url: "https://github.com/rsc-kit/rsc-kit"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-05T16:47:29Z"
lastCommitAt: "2026-12-28T13:25:13Z"
lastReleaseAt: "2026-09-09T12:50:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 46
maintainers: ["ramonmalcolm10"]
openGraphImageUrl: "https://opengraph.githubassets.com/846a125e800f9d477605691d4fc68021b8a33ffee567099f25bf13fa8fd9bcfa/rsc-kit/rsc-kit"
---

# rsc-kit

React Server Components as a Vite plugin, deployed wherever Nitro deploys.

```sh
bun create rsc-kit@latest my-app
```

## Why not just use Next?

That is the right first question, and the honest answer is that the routing
conventions here *are* Next's — `app/`, `page`/`layout`/`loading`, `@slot`,
`(.)` interception, `"use client"`, server actions, `generateMetadata`.
Inventing different names for the same ideas would cost every reader a
translation table and buy nothing.

The difference is what sits underneath.

**It is a Vite plugin, not a bundler.** You keep your `vite.config.ts`, your
plugins, your ecosystem. Adding RSC to an existing app is one entry in the
plugins array — not a migration.

**It deploys wherever you like.** [Nitro](https://nitro.build) builds the
server around your route tree, so the target is a preset — Bun, Node, Workers,
Vercel, Netlify, Deno — and not an adapter package this project has to write.

```ts
nitro({ preset: 'cloudflare_module' })
```

**There is no server file.** A generated app has none to write or maintain.
The preset is the deployment.
