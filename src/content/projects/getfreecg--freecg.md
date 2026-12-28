---
repo: "getfreecg/freeCG"
name: "freeCG"
description: "A map of your code for coding agents. Local, fast and checked against real compilers. MCP server and CLI in Rust, with an optional team server."
readmeQualityOk: true
url: "https://github.com/getfreecg/freeCG"
homepage: "https://getfreecg.github.io/"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
topics: ["artificial-intelligence", "codegraph", "codegraph-rust", "codegraphcontext", "code-graph", "code-graphs", "spanner-graph", "agentic-ai", "claude", "codex"]
stars: 6
forks: 0
openIssues: 7
closedIssues: 23
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-12-21T17:36:17Z"
lastCommitAt: "2026-12-28T16:13:46Z"
lastReleaseAt: "2026-12-25T10:52:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 63
maintainers: ["NotoriousPyro"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1505987640/13b6f3ea-3901-4929-874b-a8a66460cd90"
---

freeCG indexes a Git checkout into a graph of functions, types, files and the links between them. Your agent then asks who calls a function, what a change affects or how a feature works, and gets the source back in one answer.

It is one native program. It needs Git, and nothing else: no Node, no database server, no cloud account. Your code stays on your machine.

## Get started

**1. Install the program.** Download [the latest release](https://github.com/getfreecg/freeCG/releases/latest) for Windows, Linux or macOS and put `freecg` on your PATH. The plugins below need it too.

**2. Connect your agent.** The [plugin](https://github.com/getfreecg/freeCG/blob/HEAD/plugin/README.md) adds the server and a short skill that tells the agent when to use it.

Claude Code:

```sh
claude plugin marketplace add getfreecg/freeCG
claude plugin install freecg@freecg
```

Codex:

```sh
codex plugin marketplace add getfreecg/freeCG
codex plugin add freecg@freecg
```

Antigravity (not tried yet):

```sh
agy plugin install https://github.com/getfreecg/freeCG/tree/main/plugin
```
