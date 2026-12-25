---
repo: "provasign/prism"
name: "prism"
description: "Semantic change intelligence for coding agents — complete impact sets, edit-ready context, and diff verification. Local CLI, MCP, and Go API."
readmeQualityOk: true
url: "https://github.com/provasign/prism"
homepage: "https://provasign.dev/prism/"
language: "Go"
languages: ["Go"]
languagePcts: [95]
topics: ["ai-agents", "golang", "mcp", "tokens", "call-graph", "cli"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-06-02T00:53:07Z"
lastCommitAt: "2026-12-25T03:53:25Z"
lastReleaseAt: "2026-06-07T14:49:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 50
maintainers: ["tabladrum"]
openGraphImageUrl: "https://opengraph.githubassets.com/b0edcbfe80172124c7f5a160413f3a07331ab9ab31b73ba7a98099ca58c50cb9/provasign/prism"
---

# Prism

**See which callers and tests a code change can affect.** Prism builds a local code graph for you and your coding agent. Explore it in the browser, ask questions from the CLI or connect your agent over MCP.

[Install](#install) · [Try the graph](#quick-start) · [Set up an agent](https://github.com/provasign/prism/blob/HEAD/docs/SETUP.md) · [SBOM and CBOM](#bills-of-materials) · [Benchmarks](#benchmark)

*What happens if we change `parseBOMArgs`? In Prism’s own code, two commands and three tests call it. The outer ring shows what’s one hop further away. Select any screenshot to enlarge it.*

## Install

**Homebrew** on macOS or Linux

```sh
brew install provasign/tap/prism
```

**macOS or Linux**

```sh
curl -fsSL https://raw.githubusercontent.com/provasign/prism/v2.16.0/install.sh | VERSION=v2.16.0 bash
```

**Windows PowerShell**

```powershell
$env:VERSION="v2.16.0"; irm https://raw.githubusercontent.com/provasign/prism/v2.16.0/install.ps1 | iex
```

See [installer checks and options](https://github.com/provasign/prism/blob/HEAD/docs/SETUP.md#standalone-installer) for checksum verification, provenance and install paths.
