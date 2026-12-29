---
repo: "go-origo/origo"
name: "origo"
description: "Write a typed Go command once and run it over HTTP, CLI, MCP, WebSocket, gRPC, Cron, or direct Go calls."
readmeQualityOk: true
url: "https://github.com/go-origo/origo"
homepage: "https://go-origo.github.io/website/"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["cli", "framework", "golang", "http", "mcp", "web"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 24
watchers: 0
contributors: 3
recentReleases: 5
createdAt: "2026-11-28T10:53:37Z"
lastCommitAt: "2026-12-29T13:47:16Z"
lastReleaseAt: "2026-12-23T09:32:55Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 68
maintainers: ["akiidjk", "orls0xF"]
openGraphImageUrl: "https://opengraph.githubassets.com/2040e6cca4ff8dbcaca9fcde268ed692a070f13247367c8dd477c468ca5402fd/go-origo/origo"
---

Write a typed Go function once and run it over HTTP, CLI, MCP, WebSocket, or gRPC.<br>
  You can also schedule it with cron or call it directly from Go.

## Features

- The root module uses only the Go standard library.
- Struct tags define input validation, OpenAPI schemas and MCP tool arguments.
- Typed errors map to HTTP and gRPC status codes and CLI exit codes.
- Commands share middleware and can stream results as they arrive.
- Optional modules add authentication, sessions, caching, background jobs and OpenTelemetry tracing.
- [Database models](https://github.com/go-origo/origo/blob/HEAD/database/README.md) support PostgreSQL and SQLite.
- [The Origo CLI](https://go-origo.github.io/website/docs/how-to/origo-command) generates commands, checks your code and lists routes.

## Quickstart

Requires Go 1.27 or later.

```sh
go install github.com/go-origo/origo/cmd/origo@latest
origo new shop
cd shop
origo dev --migrate
```

The new app is a complete API with accounts, a database, sessions, cache, mail and files.
It needs no server and no account: the database is a SQLite file and mail goes to the log.
From another terminal:
