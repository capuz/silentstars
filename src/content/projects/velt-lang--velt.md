---
repo: "velt-lang/velt"
name: "velt"
description: "Familiar as TypeScript. Fast as Rust."
readmeQualityOk: true
url: "https://github.com/velt-lang/velt"
homepage: "https://veltlang.com"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [55, 41]
topics: ["async", "compiler", "llvm", "native", "performance", "programming-language", "rust", "typescript", "web-server"]
stars: 17
forks: 2
openIssues: 1208
closedIssues: 1186
watchers: 0
contributors: 2
recentReleases: 9
createdAt: "2026-10-01T08:41:41Z"
lastCommitAt: "2026-12-01T20:51:53Z"
lastReleaseAt: "2026-11-07T19:38:39Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "funded", "release_machine", "under_pressure"]
healthScore: 89
undervaluedScore: 50
maintainers: ["andtii"]
openGraphImageUrl: "https://opengraph.githubassets.com/f1948cd3df083de4e73eec9dd145edb539290fdc517dbf92de2f515fa4f493b1/velt-lang/velt"
fundingLinks: ["GITHUB:https://github.com/andtii"]
discussionCount: 0
---

# Velt

**Familiar as TypeScript. Fast as Rust.**

Velt compiles typed, modern TypeScript (classes, interfaces, generics, `async`/`await`) ahead of
time to one native executable. No interpreter, no garbage collector, every core in use.

**[veltlang.com](https://veltlang.com)** · [Getting started](https://veltlang.com/docs/book/getting-started/) ·
[Tour](https://veltlang.com/docs/book/tour/) · [Docs](https://veltlang.com/docs/) ·
[Benchmarks](https://veltlang.com/benchmarks/) · [VS Code extension](https://marketplace.visualstudio.com/items?itemName=andtii.velt)

```ts
// src/main.velt of a package made with `velt new hello --template api`: `velt run`
import { serve } from "http-server";

interface User {
  id: string;
  name: string;
}

const users = new Map<string, User>();
users.set("42", { id: "42", name: "Ada" });

await serve({ port: 8080 }, async (req: Request): Promise<Response> => {
  const id = new URL(req.url).searchParams.get("id") ?? "";
  const user = users.get(id);
  if (user === undefined) {
    return Response.json({ error: `no user ${id}` }, { status: 404 });
  }
  return Response.json(user);
});
```
