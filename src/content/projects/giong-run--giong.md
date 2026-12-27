---
repo: "giong-run/Giong"
name: "Giong"
description: "A thread-per-core async runtime for Rust on Linux, built directly on io_uring."
readmeQualityOk: true
url: "https://github.com/giong-run/Giong"
homepage: "https://giong.run"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["async", "async-runtime", "high-performance", "io-uring", "linux", "networking", "runtime", "rust", "thread-per-core"]
stars: 35
forks: 4
openIssues: 6
closedIssues: 258
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-11-11T15:51:45Z"
lastCommitAt: "2026-12-27T13:34:19Z"
lastReleaseAt: "2026-11-21T07:08:28Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 49
maintainers: ["thekivashyn", "github-actions[bot]", "concacotdua"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1454180694/d1932860-4801-4b3b-bc04-5a68b9869b05"
---

giong is an async runtime for Rust services, with one thread per core (a worker) on io_uring, and
the crates a service needs on top of it: HTTP/1.1 to HTTP/3, TLS, gRPC, PostgreSQL, MySQL, Redis,
routing and JSON. There is no Tokio underneath.

It is built for a time when AI agents write much of the code. There is one strict way to do each
thing, every error says how to fix it, and an agent can ask a running service why it is slow.

It is named after Thánh Gióng, the child of Vietnamese legend who lay silent for three years and
then rose a giant: next to nothing while idle, every core the moment load arrives.

## Quick start

```sh
curl -fsSL https://giong.run/install.sh | sh   # Windows: irm https://giong.run/install.ps1 | iex
export PATH="$HOME/.giong/bin:$PATH"           # Linux and macOS; put it in your shell's profile too

giong new api                 # a JSON API on SQLite that passes its tests
cd api
giong dev --background        # serves on 127.0.0.1:8080, rebuilds on every save
giong check                   # the compiler, clippy and giong's own checks
giong test                    # the tests, on io_uring and on epoll
giong dev stop
```
