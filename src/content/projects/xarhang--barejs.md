---
repo: "xarhang/bareJS"
name: "bareJS"
description: "Batteries-included, zero-dependency TypeScript web framework for Bun, Node.js (uWebSockets.js), Deno, Edge & AWS Lambda — O(1) JIT router (no-JIT CSP fallback), Standard Schema/TypeBox/Zod, bareTreaty RPC + SSE, OpenAPI 3.1, WebSockets, MCP, OpenTelemetry, durable workflows & built-in security."
readmeQualityOk: true
url: "https://github.com/xarhang/bareJS"
homepage: "https://xarhang.github.io/bareJS/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["batteries-included", "bun", "high-performance", "json-rpc", "openapi", "typebox", "typescript", "validation", "web-framework", "websocket"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-01-05T03:41:23Z"
lastCommitAt: "2026-12-22T08:54:55Z"
lastReleaseAt: "2026-11-24T02:01:19Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 84
maintainers: ["xarhang", "github-actions[bot]", "web-flow"]
openGraphImageUrl: "https://opengraph.githubassets.com/8b5e5b34f54aa9c787bc9d0fbb530179c22a8d2cf890e8eaf9145ea50f1da94c/xarhang/bareJS"
---

---

```typescript
import { BareJS, Type, type Context } from 'barejs';
import { mcp } from 'barejs/mcp';
import { devtools } from 'barejs/devtools';

const app = new BareJS()
  .use(devtools()) // Live profiler UI at /__bare (auto-disabled in NODE_ENV=production)
  .get('/', () => ({ hello: 'world' }))
  .post('/orders/:id', {
    params: Type.Object({ id: Type.Integer() }),
    body: Type.Object({ item: Type.String({ minLength: 1 }), qty: Type.Integer({ minimum: 1 }) }),
    response: {
      200: Type.Object({ id: Type.Number(), item: Type.String(), qty: Type.Number() }),
      404: Type.Object({ error: Type.String() })
    }
  }, (ctx: Context) => ({ id: ctx.params.id, ...ctx.body, internal_cost: 9999 })) // internal_cost auto-stripped
  .docs('/docs', { title: 'Orders API', version: '1.0.0' }) // OpenAPI 3.1 + Scalar UI
  .use(mcp({ path: '/mcp', name: 'orders-mcp' }));          // Auto-exposes routes as MCP Tools for AI Agents!

app.listen(3000);
```

---
