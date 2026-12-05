---
repo: "snykk/go-rest-boilerplate"
name: "go-rest-boilerplate"
description: "A minimal modular-monolith starting point for REST APIs in Go on net/http: modules in Clean Architecture layers enforced by an architecture test, RFC 9457 errors, PostgreSQL through pgx and goose, OpenTelemetry, and an AGENTS.md that states the rules for people and coding agents."
readmeQualityOk: true
url: "https://github.com/snykk/go-rest-boilerplate"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["boilerplate", "boilerplate-template", "go-boilerplate", "golang-template", "rest-api", "restful-api", "go-rest-boilerplate", "clean-architecture", "clean-code", "golang-api-examples"]
stars: 162
forks: 23
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2023-02-04T11:49:16Z"
lastCommitAt: "2026-12-05T12:24:09Z"
lastReleaseAt: "2026-12-05T12:24:18Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 44
maintainers: ["snykk"]
openGraphImageUrl: "https://opengraph.githubassets.com/e001bff3432f9e3af1f64f73760fa25118bc5fe6c5841d116a5d8d0c78e43630/snykk/go-rest-boilerplate"
---

# go-rest-boilerplate

A minimal, REST-first starting point for HTTP APIs in Go. Feature modules live under `internal/modules`,
each with Clean Architecture layers inside: a domain, use cases that own their ports, a REST transport and a
Postgres gateway. They are served by `net/http` over shared platform packages. The core ships with one
reference module, `article`, and the seams most services need: units of work, settings per module,
authentication and in-process events. [docs/extending.md](https://github.com/snykk/go-rest-boilerplate/blob/HEAD/docs/extending.md) shows where everything else plugs
in, such as background jobs, an outbox, caching and rate limits.
