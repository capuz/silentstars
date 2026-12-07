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
openIssues: 10
closedIssues: 287
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2020-03-24T13:03:28Z"
lastCommitAt: "2026-12-07T13:20:44Z"
lastReleaseAt: "2026-04-17T15:51:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 99
undervaluedScore: 91
maintainers: ["nattokin", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/84060b4cec439ee69bd40812d331ea485847dc87e1e9448fa86f97e94ab08901/nattokin/go-backlog"
postedAt: "2026-10-25T08:46:46.552Z"
---

go-backlog
====

[Go](https://go.dev) client library for [Nulab Backlog API](https://developer.nulab.com/docs/backlog/)

## Features

- **Type-safe option builders** — Filter and configure requests using strongly-typed option methods (e.g. `WithKeyword`, `WithCount`, `WithOrder`), avoiding raw string/map parameters.
- **Idiomatic Go structs** — API responses are mapped to Go structs with proper types (`Timestamp` values that embed `time.Time`, typed constants, etc.) instead of raw JSON.
- **Context support** — Every API method accepts `context.Context` for cancellation and timeout control.
- **Pagination iterators** — `Issue.All` and `PullRequest.All` return an iterator that fetches the results page by page, so you can range over every item without handling offsets.
- **Structured error types** — Errors are returned as typed values (e.g. `*APIResponseError` for API errors, `*ValidationError` for invalid arguments), enabling precise handling with `errors.As`.

## Requirements

- Go >= 1.26

## Installation

```
go get github.com/nattokin/go-backlog
```
