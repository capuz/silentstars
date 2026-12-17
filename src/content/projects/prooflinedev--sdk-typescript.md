---
repo: "prooflinedev/sdk-typescript"
name: "sdk-typescript"
description: "Read and request Proofline pull request reviews from Node.js with a typed TypeScript client."
readmeQualityOk: true
url: "https://github.com/prooflinedev/sdk-typescript"
homepage: "https://proofline.sh/docs/sdks/"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [53, 47]
topics: ["code-review", "nodejs", "openapi", "proofline", "typescript", "typescript-sdk"]
stars: 13
forks: 154
openIssues: 6
closedIssues: 3
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-10-15T13:50:46Z"
lastCommitAt: "2026-12-17T10:24:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 71
undervaluedScore: 56
maintainers: ["github-actions[bot]", "mohsen1"]
openGraphImageUrl: "https://opengraph.githubassets.com/12fe262b48d3cc4b9465f7135b81fad2f5671f901872a78c571c5e5a21b9ccd5/prooflinedev/sdk-typescript"
---

# @proofline/sdk

`@proofline/sdk` is the typed TypeScript client for the [Proofline](https://proofline.sh) review API. It reads and requests reviews with a scoped API token, and supports pagination, waiting for a review, retries, and typed errors. It requires Node 22 or newer.

```sh
npm install @proofline/sdk
```

```typescript
import { ProoflineClient } from "@proofline/sdk";

const client = new ProoflineClient({
  baseUrl: "https://proofline.sh",
  token: process.env.PROOFLINE_TOKEN!,
});
```

When no token is passed, the client reads `PROOFLINE_TOKEN`, keeps it in memory, and redacts it from diagnostic output. When no `baseUrl` is passed, it reads `PROOFLINE_BASE_URL` and otherwise uses `https://proofline.sh`, as the CLI and the MCP bridge do, so `new ProoflineClient()` works for the hosted service. An empty variable counts as unset, and a value that is not an HTTPS origin or a loopback HTTP origin is refused by name. The [SDK guide](https://proofline.sh/docs/sdks/) and [API reference](https://proofline.sh/docs/api/) cover every operation.
