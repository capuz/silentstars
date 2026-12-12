---
repo: "durable-workflow/server"
name: "server"
description: "Language-neutral workflow orchestration server for running durable workflows with external workers over HTTP. Supports task polling, schedules, namespaces, history export, role-scoped auth, and Docker/Compose/Kubernetes deployment, with persistence backed by SQLite, MySQL, or PostgreSQL."
readmeQualityOk: true
url: "https://github.com/durable-workflow/server"
homepage: "https://durable-workflow.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [74]
topics: ["cronjob-scheduler", "distributed-cron", "distributed-systems", "microservice-framework", "microservice-orchestration", "microservices-architecture", "orchestrator", "workflow-automation", "workflow-engine", "workflow-management"]
stars: 10
forks: 2
openIssues: 6
closedIssues: 416
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-04-12T03:45:35Z"
lastCommitAt: "2026-12-12T21:25:25Z"
lastReleaseAt: "2026-05-03T04:55:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 64
maintainers: ["rmcdaniel"]
openGraphImageUrl: "https://opengraph.githubassets.com/96baca38faf606618a883e5fb29cf8887acf2306d33f41cdbaf7d0e423c9e429/durable-workflow/server"
---

# Durable Workflow Server

Durable Workflow gives you workflow semantics without a cluster, a
gRPC/Protobuf toolchain, or FFI-wrapped SDKs. You can
[self-host the Server in minutes](#run-server) and write a
[protocol-compliant worker](https://github.com/durable-workflow/server/blob/HEAD/resources/platform-protocol-specs/worker-protocol-api.openapi.yaml)
in any language over plain HTTP.

Durable Workflow Server is the self-hosted, language-neutral runtime for
durable workflows. It records workflow state and history, matches tasks to
workers, fires timers and schedules, manages namespaces, and resumes execution
after process or infrastructure restarts.

Applications connect through first-party Go, PHP, Python, and Rust
SDKs. Workers
run in your application environment and can scale independently from Server.

[Documentation](https://durable-workflow.com/docs/2.0/) | [Sample App](https://github.com/durable-workflow/sample-app) | [CLI](https://github.com/durable-workflow/cli) | [Waterline](https://github.com/durable-workflow/waterline)
