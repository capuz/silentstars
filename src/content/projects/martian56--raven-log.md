---
repo: "martian56/raven-log"
name: "raven-log"
description: "A leveled logger for Raven with colored output and level filtering. No dependencies."
readmeQualityOk: true
url: "https://github.com/martian56/raven-log"
homepage: "https://raven.ufazien.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["log", "logging", "logging-library", "raven", "logger", "raven-language"]
stars: 15
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 7
createdAt: "2026-06-11T08:47:15Z"
lastCommitAt: "2026-12-15T23:37:06Z"
lastReleaseAt: "2026-12-15T23:37:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 68
undervaluedScore: 34
maintainers: ["martian56"]
openGraphImageUrl: "https://opengraph.githubassets.com/7a88fdb94df52412c9ef281e5c0c6c6e52fc43c17cec8a2391759584760a5b89/martian56/raven-log"
---

# raven-log

A leveled logger for Raven. Four levels, a minimum-level filter, colored tags
when you want them, and an optional name to mark which part of the app a line
came from. It's just `lib.rv`, no dependencies.

## Install

```toml
[dependencies]
"github.com/martian56/raven-log" = "v0.8.0"
```

## Usage

For a quick script, the package-level functions log through a shared logger set
to Info:

```rust
from "github.com/martian56/raven-log" import info, warn, error

fun main() {
    info("server started")
    warn("disk almost full")
    error("connection refused")
}
```

When you want your own settings, build a `Logger` and chain the configuration.
Each call hands back a configured copy, so a `Logger` is just a value you can
pass around:

```rust
from "github.com/martian56/raven-log" import Logger, Level

fun main() {
    let log = Logger.new().named("api").level(Level.Debug)
    log.debug("handling GET /users")
    log.info("200 OK in 4ms")

    // No color, and only Warn and above:
    let q = Logger.new().colored(false).level(Level.Warn).named("worker")
    q.info("this one is dropped")
    q.warn("retrying job 42")
}
```
