---
repo: "skyhook-io/redact"
name: "redact"
description: "Fast, zero-dependency Go library and CLI that redacts secrets — passwords, API keys and tokens — from logs, JSON and Kubernetes YAML before AI agents read them. Also works in CI pipelines and application logging."
readmeQualityOk: true
url: "https://github.com/skyhook-io/redact"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["ai-agents", "ai-security", "cli", "data-masking", "data-redaction", "devsecops", "go-library", "golang", "kubernetes", "llm-security"]
stars: 31
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 8
createdAt: "2026-12-18T21:38:07Z"
lastCommitAt: "2026-12-29T17:51:34Z"
lastReleaseAt: "2026-12-29T14:28:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 35
maintainers: ["nadaverell"]
openGraphImageUrl: "https://opengraph.githubassets.com/d84c358398d81ad5e772e17398a6db10899ca380829d380367974502d421c938/skyhook-io/redact"
---

# redact

**Mask secrets in logs, shell output and Kubernetes manifests.** Pipe logs through `redact` before shipping them to a collector, filter tool results before Claude Code or Codex reads them, or call it from Go. It runs locally with zero third-party dependencies.

```console
$ echo 'request_id=8fd2 connect failed: postgres://app:hunter2@db:5432/orders' | redact
request_id=8fd2 connect failed: postgres://app:[REDACTED]@db:5432/orders
```

We built `redact` for [Radar](https://github.com/skyhook-io/radar), our Kubernetes UI. You can deny an agent access to every Secret in the cluster and still give it the database password when it reads a pod’s crash log. So Radar filters logs and Kubernetes objects before sending them over MCP.

We [benchmarked `redact` against eight other open source tools](#benchmarks). It masked **90.3%** of secrets, compared to **59.4%** for the [next best comparable tool](#comparable-tools).

On a [1 MiB Kubernetes pod list](https://github.com/skyhook-io/redact/blob/HEAD/docs/comparison.md#speed), `redact` took **2.5 ms**. Gitleaks took **261 ms**. For streaming logs, `redact` processed **817 MiB/s on one core**, **2.45×** as fast as the runner-up.
