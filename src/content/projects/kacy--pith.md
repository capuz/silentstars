---
repo: "kacy/pith"
name: "pith"
description: "A small language that compiles itself to native code. Python shaped but with the speed and confidence of Go and Rust"
readmeQualityOk: true
url: "https://github.com/kacy/pith"
homepage: "https://pithlang.org"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [70, 23]
topics: ["ai-", "cranelift", "language", "ai-lan"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 125
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-03-02T00:15:02Z"
lastCommitAt: "2026-12-22T20:22:41Z"
lastReleaseAt: "2026-11-12T17:22:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 75
maintainers: ["kacy"]
openGraphImageUrl: "https://opengraph.githubassets.com/5060bfc35379375dc4c662c7824837ddb03d0523f8b648225752a7a06d01f817/kacy/pith"
---

# Pith

Pith is a small, statically typed language for writing servers. It has
Python-shaped syntax, compiles to native binaries, uses result types instead
of exceptions, and manages memory with reference counting instead of a
garbage collector. The compiler and the standard library are written in
Pith.

Pith is young. The first commit was in March 2026, the current release is
v0.2.18, and the language still changes in breaking ways between releases.
It runs on Linux and macOS. If you try it and something breaks, please open
an issue.

## A small server

```pith
import std.web as web
import std.net.http as http

fn greet(req: web.Request) -> http.HttpResponse:
    return http.text(200, "hello, " + req.param("name"))

fn main() -> Int!:
    mut app := web.new()
    app = app.get("/", fn(req: web.Request) => http.text(200, "welcome"))
    app = app.get("/hello/:name", greet)
    return app.listen("0.0.0.0", 8080)!
```
