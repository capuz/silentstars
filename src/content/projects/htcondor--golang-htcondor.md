---
repo: "htcondor/golang-htcondor"
name: "golang-htcondor"
description: "Implementation of the HTCondor client libraries in pure Go"
readmeQualityOk: true
url: "https://github.com/htcondor/golang-htcondor"
language: "Go"
languages: ["Go"]
languagePcts: [84]
stars: 7
forks: 6
openIssues: 12
closedIssues: 82
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2025-11-12T00:07:47Z"
lastCommitAt: "2026-12-16T01:05:48Z"
lastReleaseAt: "2026-03-11T02:32:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 97
undervaluedScore: 89
maintainers: ["bbockelm", "preshanth"]
openGraphImageUrl: "https://opengraph.githubassets.com/1fe523674a08c5438e164bc279910a67b3e3511caa2ab8d64ec27d198bccdf42/htcondor/golang-htcondor"
---

# golang-htcondor

A Go client library for HTCondor — collector queries, schedd
submission and management, file transfer, sandbox handling, and pool
metrics — plus two long-running servers built on top of it.

## What's in this repo

- **Go library** (`github.com/htcondor/golang-htcondor`) — idiomatic
  Go bindings mirroring the HTCondor Python bindings. Submit jobs,
  query the schedd/collector, transfer files, build sandboxes,
  collect pool metrics. See [docs/developer/library.md](https://github.com/htcondor/golang-htcondor/blob/HEAD/docs/developer/library.md).
- **`htcondor-api`** — RESTful HTTP API server with a bundled SPA,
  OAuth2/OIDC support, API-key auth, an embedded IDP, admin UI, and
  an LLM-powered chat assistant. Runs standalone, under
  `condor_master`, or in Docker. See [docs/operator/index.md](https://github.com/htcondor/golang-htcondor/blob/HEAD/docs/operator/index.md).
- **`htcondor-mcp`** — [Model Context Protocol](https://modelcontextprotocol.io/)
  server that exposes the same engine to LLM agents (Claude Code,
  etc.) over stdio. See [docs/operator/index.md](https://github.com/htcondor/golang-htcondor/blob/HEAD/docs/operator/index.md).
