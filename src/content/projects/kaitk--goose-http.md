---
repo: "kaitk/goose-http"
name: "goose-http"
description: "An experimental HTTP/1.1 server in Goose"
readmeQualityOk: true
url: "https://github.com/kaitk/goose-http"
language: "Goose"
languages: ["Goose"]
languagePcts: [54]
topics: ["goose", "http", "http-server", "io-uring", "iocp", "kqueue"]
stars: 26
forks: 4
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2026-10-10T14:28:54Z"
lastCommitAt: "2026-12-17T05:30:51Z"
lastReleaseAt: "2026-10-22T20:26:31Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 43
maintainers: ["kaitk"]
openGraphImageUrl: "https://opengraph.githubassets.com/04e8f247750a9daa90f6a8b5d7808fe28db22a6ce8e59bdea0e96e3e640fec2a/kaitk/goose-http"
---

# goose-http

An HTTP/1.1 server package for [Goose](https://github.com/aardappel/goose), with one
event loop per worker, inspired by [Tina](https://github.com/pmbanugo/tina). It uses
io_uring or epoll on Linux, kqueue on macOS, and I/O completion ports (IOCP) on Windows.

Experimental: tested and benchmarked, but not yet used in production. The API still
changes between tags.

[Examples](https://github.com/kaitk/goose-http/blob/HEAD/examples/README.md) · [Patterns](https://github.com/kaitk/goose-http/blob/HEAD/docs/patterns.md) · [API](https://github.com/kaitk/goose-http/blob/HEAD/docs/api.md) ·
[Benchmarks](https://github.com/kaitk/goose-http/blob/HEAD/docs/benchmarks.md) · [Architecture](https://github.com/kaitk/goose-http/blob/HEAD/docs/architecture.md) · [Embedded Linux](https://github.com/kaitk/goose-http/blob/HEAD/docs/embedded.md) ·
[Development](https://github.com/kaitk/goose-http/blob/HEAD/docs/development.md) · [Changelog](https://github.com/kaitk/goose-http/blob/HEAD/CHANGELOG.md)

For a full framework with typed routes, extractors, middleware, and optional route
generation from OpenAPI, see [Plod](https://github.com/kaitk/plod).
