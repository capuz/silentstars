---
repo: "nattokin/go-backlog"
name: "go-backlog"
description: "Go client library for Nulab Backlog API"
readmeQualityOk: true
url: "https://github.com/nattokin/go-backlog"
homepage: "https://pkg.go.dev/github.com/nattokin/go-backlog"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["backlog", "nulab-backlog", "backlog-client", "backlog-api"]
stars: 5
forks: 2
openIssues: 12
closedIssues: 464
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2020-03-24T13:03:28Z"
lastCommitAt: "2026-12-28T17:05:59Z"
lastReleaseAt: "2026-12-29T04:00:34Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "legacy_hero", "release_machine"]
healthScore: 99
undervaluedScore: 100
maintainers: ["nattokin", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/73df5846f348b312c5b91719da5720c962761bea7d6a3c5c09184c5508170734/nattokin/go-backlog"
postedAt: "2026-10-25T08:46:46.552Z"
---

go-backlog
====

[Go](https://go.dev) client library for [Nulab Backlog API](https://developer.nulab.com/docs/backlog/)

## Features

- **Type-safe option builders** — Filter and configure requests using strongly-typed option methods (e.g. `WithKeyword`, `WithCount`, `WithOrder`), avoiding raw string/map parameters.
- **Idiomatic Go structs** — API responses are mapped to Go structs with proper types (`time.Time` values, typed constants, etc.) instead of raw JSON.
- **Context support** — Every API method accepts `context.Context` for cancellation and timeout control.
- **Pagination iterators** — The `All` methods, such as `Issue.All`, `PullRequest.All` and `Issue.Comment.All`, return an iterator that fetches the results page by page, so you can range over every item without handling offsets.
- **Structured error types** — API errors and invalid arguments are returned as typed values (e.g. `*APIError`, `*ValidationError`), enabling precise handling with `errors.As`.

## Requirements

- Go >= 1.26

## Installation

```
go get github.com/nattokin/go-backlog
```
