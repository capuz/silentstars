---
repo: "martian56/raven-uuid"
name: "raven-uuid"
description: "UUID generation and parsing for Raven, in pure Raven with no external dependencies."
readmeQualityOk: true
url: "https://github.com/martian56/raven-uuid"
homepage: "https://raven.ufazien.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["raven", "uuid", "uuid-generator", "library", "raven-language"]
stars: 16
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-06-02T16:36:48Z"
lastCommitAt: "2026-12-15T23:39:35Z"
lastReleaseAt: "2026-07-15T10:12:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 66
undervaluedScore: 25
maintainers: ["martian56"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ffc7d391315aede961991c73391d2aa7a896702615e4008e83f17cedc3e258c/martian56/raven-uuid"
---

# raven-uuid

UUID generation and parsing for Raven, in pure Raven with no external dependencies.

Supported versions:

- **v4**: random
- **v7**: Unix-time ordered (sortable by creation time)
- **v1**: time plus a random node

Name-based **v3** (MD5) and **v5** (SHA-1) need a hash implementation and are
deferred to a future crypto package.

## Install

```toml
[dependencies]
"github.com/martian56/raven-uuid" = "v0.8.0"
```

## Usage

```rust
from "github.com/martian56/raven-uuid" import Uuid

fun main() {
    let id = Uuid.v4()
    print(id.to_string()) // e.g. 4a81a9ca-f983-4ed2-aad7-df5f73db6ef9
    print(id.version()) // 4

    let ordered = Uuid.v7() // time-ordered, uses the system clock
    print(ordered.to_string())

    match Uuid.parse("4a81a9ca-f983-4ed2-aad7-df5f73db6ef9") {
        case Ok(u) { print(u.is_nil()) }
        case Err(e) { print(e) }
    }
}
```

For reproducible output (tests), use the `*_with` forms and seed the `Rng`
yourself:

```rust
from std.random import Rng

let rng = Rng.new(42)
let id = Uuid.v4_with(rng) // deterministic given the seed
```
