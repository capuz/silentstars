---
repo: "dev-five-git/vespera"
name: "vespera"
description: "A fully automated OpenAPI engine for Axum with zero-config route and schema discovery"
readmeQualityOk: true
url: "https://github.com/dev-five-git/vespera"
language: "Rust"
languages: ["Rust", "Java"]
languagePcts: [76, 20]
stars: 31
forks: 4
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2025-11-24T11:14:46Z"
lastCommitAt: "2026-12-04T19:42:32Z"
lastReleaseAt: "2025-11-26T07:10:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 59
maintainers: ["owjs3901"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b5a62c7066ff20500084394bfe89ab97e8ca5e553c27a04ab2bc13f5e66348e/dev-five-git/vespera"
fundingLinks: ["GITHUB:https://github.com/dev-five-git", "PATREON:https://patreon.com/JeongMinOh"]
discussionCount: 0
---

# Vespera

**FastAPI-like developer experience for Rust.** Zero-config OpenAPI 3.1 generation for Axum.

```rust
// That's it. Swagger UI at /docs, OpenAPI at openapi.json
let app = vespera!(openapi = "openapi.json", docs_url = "/docs");
```

## Why Vespera?

| Feature | Vespera | Manual Approach |
|---------|---------|-----------------|
| Route registration | Automatic (file-based) | Manual `Router::new().route(...)` |
| OpenAPI spec | Generated at compile time | Hand-written or runtime generation |
| Schema extraction | From Rust types (`#[derive(Schema)]`) | Manual JSON Schema |
| **Request validation** | **`Validated<T>` extractor → auto `422`** | Manual checks in every handler |
| **Server startup** | **`.serve("0.0.0.0:3000")` one-liner** | `TcpListener::bind` + `axum::serve` |
| Swagger UI | Built-in | Separate setup |
| Type safety | Compile-time verified | Runtime errors |

## Quick Start

### 1. Add Dependencies

```toml
[dependencies]
vespera = "0.8"
tokio = { version = "1", features = ["full"] }
serde = { version = "1", features = ["derive"] }
```
