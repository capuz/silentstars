---
repo: "unjs/env-runner"
name: "env-runner"
description: "Generic environment runner for JavaScript runtime."
readmeQualityOk: true
url: "https://github.com/unjs/env-runner"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 49
forks: 11
openIssues: 2
closedIssues: 29
watchers: 0
contributors: 29
recentReleases: 0
createdAt: "2026-03-10T00:37:26Z"
lastCommitAt: "2026-12-21T14:39:50Z"
lastReleaseAt: "2026-06-11T10:54:31Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 92
undervaluedScore: 47
maintainers: ["pi0", "pi0x", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/88d03150e2c8d9afb2ef7a75ec31c858fa3a911b7a6d525bd3ea7708714fa6be/unjs/env-runner"
---

# env-runner

Generic environment runner for JavaScript runtimes. Run your server apps across Node.js worker threads, child processes, Bun, Deno, Cloudflare Workers (via miniflare), Vercel, Netlify, or in-process — with hot-reload, WebSocket proxying, and bidirectional messaging.

## Usage

### App Entry

Create a server entry module that exports a `fetch` handler:

```ts
// app.ts
export default {
  fetch(request: Request) {
    return new Response("Hello!");
  },
};
```

### CLI

The quickest way to run your app:

```bash
npx env-runner app.ts
```

**Flags:**
