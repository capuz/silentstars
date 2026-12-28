---
repo: "kpavlov/spec17"
name: "spec17"
description: "Requirements traceability for coding agents and their teams. Review requirement changes in Git, trace them to code and tests, and find   missing links. Runs locally with an MCP server, an agent skill, a web dashboard, and a CLI. GitHub Action. Built in Rust."
readmeQualityOk: true
url: "https://github.com/kpavlov/spec17"
homepage: "https://spec17.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [62]
topics: ["mcp-server", "rust", "spec-driven-development", "svelte", "change-impact-analysis", "test-traceability", "traceability-matrix", "local-web-ui", "cli", "cli-tool"]
stars: 7
forks: 1
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-16T11:21:25Z"
lastCommitAt: "2026-12-28T11:57:10Z"
lastReleaseAt: "2026-12-05T11:57:21Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 59
maintainers: ["kpavlov", "renovate[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/82792024a4a7978894140a461cecdd8a7a7ee3e46b21f58d443c6e179185e24b/kpavlov/spec17"
discussionCount: 0
promoted: true
postedAt: "2026-12-27T00:48:52.501Z"
---

# spec17

**Requirements traceability for spec-driven development.** A pull request changes how retries should work. Which tests cover the new wording, and what code should you review? spec17 connects Markdown requirements to tagged tests, source citations, and Git changes so you can answer those questions before you merge.

**[Try the sample project](https://spec17.dev/quickstart/#try-an-example)** · [Scan your own repository](#quickstart) · [Project website and docs](https://spec17.dev/)

## Quickstart

Install a prebuilt release with Homebrew on an Apple Silicon Mac or on Linux (arm64 or x86_64). For other platforms, see [Build from source](https://spec17.dev/quickstart/#build-from-source).

```sh
brew tap kpavlov/spec17 https://github.com/kpavlov/spec17
brew install kpavlov/spec17/spec17
spec17 --version
```

From a project with Markdown requirements, run the report to see which requirements have tagged tests or source citations.

```sh
spec17 report
```
