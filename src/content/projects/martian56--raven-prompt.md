---
repo: "martian56/raven-prompt"
name: "raven-prompt"
description: "Interactive terminal prompts (ask, confirm, select) for Raven."
readmeQualityOk: true
url: "https://github.com/martian56/raven-prompt"
homepage: "https://raven.ufazien.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["cli", "interactive", "prompt", "raven", "terminal", "raven-language"]
stars: 14
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-11T14:14:00Z"
lastCommitAt: "2026-12-15T23:42:07Z"
lastReleaseAt: "2026-06-11T14:55:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 23
maintainers: ["martian56"]
openGraphImageUrl: "https://opengraph.githubassets.com/e1d9979fdd92ec4beff1dbbe992f77fccd1a3fad0e5bef23d99c7f69e5db08fd/martian56/raven-prompt"
---

# raven-prompt

Small interactive prompts for a terminal program: ask a question, confirm a
yes/no, or pick from a menu. The question is styled with raven-color, and the
answer interpreters are plain functions you can test on their own.

## Install

```toml
[dependencies]
"github.com/martian56/raven-prompt" = "v0.7.0"
```

That pulls in raven-color too.

## Usage

```rust
from "github.com/martian56/raven-prompt" import ask, ask_default, confirm, select

fun main() {
    let name = ask("What's your name")
    let env = ask_default("Environment", "production")
    if confirm("Deploy now", false) {
        let region = select("Region", ["us-east", "eu-west", "ap-south"])
    }
}
// region is the chosen 0-based index, or -1 if the answer wasn't valid
```

Each prompt reads one line from standard input. On end of input (a pipe, or no
terminal) it returns the default instead of hanging: an empty string for `ask`,
the given default for `ask_default` and `confirm`, and -1 for `select`.
