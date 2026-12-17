---
repo: "flux-systems-dev/flux"
name: "flux"
description: "A durable execution engine in a single Rust binary. Run existing Temporal workflows with seven official SDKs, built-in storage and no external database."
readmeQualityOk: true
url: "https://github.com/flux-systems-dev/flux"
homepage: "https://tryflux.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [80]
topics: ["ai-agents", "distributed-systems", "durable-execution", "grpc", "orchestration", "rust", "temporal", "workflow-engine"]
stars: 12
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-09T23:42:21Z"
lastCommitAt: "2026-12-17T05:26:19Z"
lastReleaseAt: "2026-12-16T08:11:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 47
maintainers: ["tryflux-dev"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1490575745/cc569324-9528-4397-8e43-52d32d2d9e45"
discussionCount: 0
---

# Flux

**Flux is a durable execution engine for your existing Temporal workflows.** It records progress on disk so workers can pick up after a crash. One Rust binary includes storage and a web console.

[**Quickstart**](#quickstart) · [Connect a worker](#connect-a-temporal-worker) · [AI agents](#resume-an-ai-agent) · [Benchmarks](#benchmarks) · [Documentation](https://tryflux.dev/docs) · [Flux Cloud](https://tryflux.dev)

## Quickstart

Start the gRPC server (`127.0.0.1:7233`) and web console (`http://127.0.0.1:9090/ui/`) in one command with Homebrew (macOS & Linux) or Docker:

```bash
brew install flux-systems-dev/tap/fluxd
fluxd dev
```

```bash
docker run --rm \
  -p 127.0.0.1:7233:7233 -p 127.0.0.1:9090:9090 \
  public.ecr.aws/q2q3q6n9/fluxd:latest
```

Point a Temporal client and worker at **`127.0.0.1:7233`** in the `default` namespace. Start a workflow and [open the console](http://127.0.0.1:9090/ui/) to see which steps ran, how long they took and what they returned.
