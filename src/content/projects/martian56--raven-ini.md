---
repo: "martian56/raven-ini"
name: "raven-ini"
description: "Parse INI config files for Raven. No dependencies."
readmeQualityOk: true
url: "https://github.com/martian56/raven-ini"
homepage: "https://raven.ufazien.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["config", "configuration", "ini", "parser", "raven", "raven-language"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-11T13:26:15Z"
lastCommitAt: "2026-12-15T23:36:03Z"
lastReleaseAt: "2026-06-11T14:54:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 24
maintainers: ["martian56"]
openGraphImageUrl: "https://opengraph.githubassets.com/05b6134ad9ee42831d920c67492987c825e4910dd9b7aca1645654b86a915e6a/martian56/raven-ini"
---

# raven-ini

Reads INI-style config: `[sections]`, `key = value`, and `;` or `#` comments.
Keys before the first section go in the global section, which you read with an
empty name. No dependencies.

## Install

```toml
[dependencies]
"github.com/martian56/raven-ini" = "v0.7.0"
```

## Usage

```rust
from "github.com/martian56/raven-ini" import parse

let text = "[server]\nhost = 0.0.0.0\nport = 8080\n"
match parse(text) {
    case Ok(cfg) {
        let host = cfg.get_or("server", "host", "localhost")
        let port = cfg.get_or("server", "port", "80")
    }
    case Err(e) { print(e.to_string()) }   // "ini:3: expected key = value"
}
```

A key that appears before any `[section]` lives in the global section, which you
read with `""` as the section name:

```rust
cfg.get_or("", "title", "")
```

## What's there

`get(section, key)` returns an `Option[str]`, and `get_or(section, key,
fallback)` falls back when it's missing. `has(section, key)` is the presence
check. `section(name)` hands you a plain map of one section's keys, and
`sections()` lists the section names in order.

Values are trimmed but otherwise taken as written, and comments go on their own
line.

## License

MIT
