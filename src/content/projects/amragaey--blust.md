---
repo: "amragaey/blust"
name: "blust"
description: "Fast Express-style web framework for Blood (bloodlang): routing, middleware, OpenAPI and optional cells. Routes go brrr."
readmeQualityOk: true
url: "https://github.com/amragaey/blust"
homepage: "https://blust.dev"
language: "Python"
languages: ["Python"]
languagePcts: [50]
topics: ["blood", "bloodlang", "express", "http", "web-framework", "api-framework", "backend", "express-alternative", "http-server", "json-api"]
stars: 15
forks: 0
openIssues: 3
closedIssues: 24
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-12-27T03:17:36Z"
lastCommitAt: "2026-12-29T05:38:07Z"
lastReleaseAt: "2026-12-29T05:32:32Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 98
undervaluedScore: 48
maintainers: ["amragaey"]
openGraphImageUrl: "https://opengraph.githubassets.com/b3b19b30b9a3bfd2ffea0b77de55e9ad00e77286139c71b396dde099a08556c0/amragaey/blust"
discussionCount: 0
---

Looks like Express. Serves 2.4× the requests.

routing, middleware, routers, OpenAPI docs and optional cells.</p>

```blood
namespace hello

fn hello(req: http.Request, mut res: blust.Res, state: ()) {
    res.send("Hello, World!")
}

pub fn main() fails { std.sys.IoError, http.RouteConflict } {
    provide { std.sys.Host } {
        let app = blust.App.new(())
        app.get("/", hello)
        app.listen(3000u16)?
    }
}
```

## Benchmarks

**Top throughput of the seven frameworks we measured, on 2.2 MiB of memory.**

| Framework | Language | Plaintext req/s | JSON req/s | p99 ms (JSON) | Memory MiB | First response ms |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| **Blust** | Blood | **240,745** | **227,095** | 0.49 | **2.2** | **2.4** |
| Axum | Rust | 221,420 | 219,631 | **0.39** | 12.4 | **2.5** |
| Fastify | Node | 161,404 | 153,002 | 0.81 | 117.4 | 57 |
| Gin | Go | 154,716 | 144,036 | 0.90 | 16.1 | 5.0 |
| Hono | Node | 152,510 | 139,929 | 0.88 | 106.9 | 36 |
| Express | Node | 103,685 | 94,522 | 1.31 | 113.2 | 44 |
| FastAPI | Python | 20,523 | 14,634 | 8.58 | 44.8 | 167 |

On JSON that is **2.4× Express**, and a nose ahead of **Axum**, which has the better p99.
