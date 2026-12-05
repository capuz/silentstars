---
repo: "ruihe774/de-runtime"
name: "de-runtime"
description: "A small, fast JavaScript/TypeScript runtime: the core of Deno (the Deno.* API, Web APIs and the permission system) without the cloud and tooling parts."
readmeQualityOk: true
url: "https://github.com/ruihe774/de-runtime"
language: "JavaScript"
languages: ["JavaScript", "Rust", "HTML"]
languagePcts: [26, 26, 25]
topics: ["deno", "javascript", "rust", "typescript"]
stars: 5
forks: 0
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 6
createdAt: "2026-11-28T21:49:52Z"
lastCommitAt: "2026-12-05T12:24:31Z"
lastReleaseAt: "2026-12-04T22:52:43Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 69
undervaluedScore: 47
maintainers: ["ruihe774", "bartlomieju", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/03ffd1171b7c224d0c08b3fe511992f74cd829e404fa2bdd575180ef259bf79c/ruihe774/de-runtime"
---

# De-runtime

A small, fast JavaScript/TypeScript runtime: the core of [Deno](https://github.com/denoland/deno)
(the `Deno.*` API, Web APIs and the permission system) without the cloud and tooling parts.

Commands:
```
de-runtime run [OPTIONS] <FILE|URL|-> [ARGS...]
de-runtime eval [-p] [OPTIONS] <CODE> [ARGS...]
```

Your code:
```ts
// hello.ts
const res = await fetch("https://example.com");
console.log(res.status, (await res.text()).length);
```

Run!
```bash
de-runtime run --allow-net=example.com hello.ts
```

## Why

Deno's team has announced that the runtime will wind down after a period of maintenance fixes.
De-runtime keeps the part that is most useful to keep alive: the runtime itself. The monorepo is
layered well enough to cut by deleting leaf crates, so what remains is much smaller than Deno while
still starting in about 10 ms thanks to a V8 startup snapshot.

It is a fork, not a rewrite. Crate names (`deno_core`, `deno_runtime`, `deno_*`) and the directory
layout match upstream so fixes can still be merged from `denoland/deno`.
