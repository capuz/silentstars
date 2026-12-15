---
repo: "martian56/raven-dotenv"
name: "raven-dotenv"
description: "Parse .env files into a typed config for Raven. No dependencies."
readmeQualityOk: true
url: "https://github.com/martian56/raven-dotenv"
homepage: "https://raven.ufazien.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["config", "configuration", "dotenv", "env", "raven", "environment-variables", "parser", "raven-language"]
stars: 13
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-11T11:42:49Z"
lastCommitAt: "2026-12-15T23:34:59Z"
lastReleaseAt: "2026-06-11T14:54:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 24
maintainers: ["martian56"]
openGraphImageUrl: "https://opengraph.githubassets.com/aea5573bd53711186d1347b82d2684677bb522b36952725f22d3ec33c772600d/martian56/raven-dotenv"
---

# raven-dotenv

A `.env` parser for Raven. It reads the usual `KEY=value` lines into a config
object with typed getters, so you ask for an `int` or a `bool` and get one back,
with a fallback for when the key isn't set. No dependencies.

## Install

```toml
[dependencies]
"github.com/martian56/raven-dotenv" = "v0.7.0"
```

## Usage

```rust
from "github.com/martian56/raven-dotenv" import load

fun main() {
    match load(".env") {
        case Ok(cfg) {
            let port = cfg.get_int_or("PORT", 8080)
            let url = cfg.get_or("DATABASE_URL", "sqlite://local.db")
            let debug = cfg.get_bool_or("DEBUG", false)
        }
        case Err(e) { print(e.to_string()) }
    }
}
```

If you already have the text in hand (a string rather than a file), call `parse`
instead of `load`. Either way you get back a `Config`, or a `ParseError` that
names the line it choked on, like `.env:3: unterminated quoted value`.

A `Config` also has `require`, for the keys you can't run without:

```rust
match cfg.require("API_KEY") {
    case Ok(key) { connect(key) }
    case Err(msg) { print(msg) }     // "missing required key: API_KEY"
}
```
