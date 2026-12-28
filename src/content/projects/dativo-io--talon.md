---
repo: "dativo-io/talon"
name: "talon"
description: "Control plane for company AI use cases. One self-hosted operating layer for shared budgets, policies, reliability, and session understanding, with verifiable evidence. EU-friendly: self-host, PII controls, data residency."
readmeQualityOk: true
url: "https://github.com/dativo-io/talon"
homepage: "https://dativo.io"
language: "Go"
languages: ["Go"]
languagePcts: [85]
topics: ["ai-agents", "ai-compliance", "data-sovereignty", "eu-ai-act", "gdpr", "llm-gateway", "llmops", "mcp", "opa", "openai-proxy"]
stars: 19
forks: 12
openIssues: 81
closedIssues: 301
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-02-15T16:58:32Z"
lastCommitAt: "2026-12-28T16:16:15Z"
lastReleaseAt: "2026-02-26T13:12:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 96
undervaluedScore: 66
maintainers: ["sergeyenin", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1158615079/5531ec50-a56c-4ff3-9b67-0d541835ba2f"
---

An open-source, self-hosted control plane for your company's AI use cases.<br>
Manage costs, data and business actions under one company policy, with signed evidence of its decisions.

## Try Talon

On Linux x86_64 or macOS (the published release is verified on Linux x86_64), with `bash`, `curl` and `perl`. No Docker, no provider key. The installer writes `talon` to `~/.local/bin`, **or replaces a `talon` already on your `PATH`**; the quickstart creates a configuration, generated keys (`talon.env`) and data in the new directory, and holds the terminal until you press Ctrl-C:

```bash
curl -fsSL https://github.com/dativo-io/talon/releases/download/v1.18.6/install.sh | TALON_VERSION=v1.18.6 sh
mkdir talon-fleet && cd talon-fleet
talon init --pack fleet-quickstart
bash ./quickstart.sh
```

It registers three AI use cases under one company policy, sends seven requests through Talon and checks what happened (abridged output of the published v1.18.6 release):
