---
repo: "martian56/raven-url"
name: "raven-url"
description: "URL parsing and query-string handling for Raven. No dependencies."
readmeQualityOk: true
url: "https://github.com/martian56/raven-url"
homepage: "https://raven.ufazien.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["query-string", "raven", "url", "url-parser", "parser", "raven-language"]
stars: 14
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-06-11T13:24:18Z"
lastCommitAt: "2026-12-15T23:38:27Z"
lastReleaseAt: "2026-12-15T23:38:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 65
undervaluedScore: 31
maintainers: ["martian56"]
openGraphImageUrl: "https://opengraph.githubassets.com/92a038373e71802b7c5f20075a039c2b32e46ff7505ca55020a7bbf8370d2b36/martian56/raven-url"
---

# raven-url

Pulls a URL apart into its pieces and helps with query strings. Percent-encoding
is handled by `std/encoding`, so this leans on that and adds the parsing and the
query map on top. No third-party dependencies.

## Install

```toml
[dependencies]
"github.com/martian56/raven-url" = "v0.8.0"
```

## Usage

```rust
from "github.com/martian56/raven-url" import Url

let u = Url.parse("https://api.example.com:8080/v1/items?page=2&q=hi#top")
u.scheme      // "https"
u.host        // "api.example.com"
u.port        // "8080"
u.path        // "/v1/items"
u.fragment    // "top"
u.params()    // a map: { "page": "2", "q": "hi" }
```

Parsing is lenient. A relative-looking string like `example.com/path` still
parses; the scheme and port just come back empty, and `is_absolute()` tells you
whether both a scheme and host were there.

## Query strings

```rust
from "github.com/martian56/raven-url" import parse_query, build_query

let m = parse_query("page=2&q=hello%20world")   // { "page": "2", "q": "hello world" }

build_query({"name": "a b"})                     // "name=a%20b"
```
