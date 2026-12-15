---
repo: "dottorblaster/amake"
name: "amake"
description: "A task runner for AI CLI tools"
readmeQualityOk: true
url: "https://github.com/dottorblaster/amake"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 8
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-20T09:02:05Z"
lastCommitAt: "2026-12-15T10:09:07Z"
lastReleaseAt: "2026-06-22T15:38:03Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 76
undervaluedScore: 38
maintainers: ["dependabot[bot]", "dottorblaster", "Squiggly-BitOps"]
openGraphImageUrl: "https://opengraph.githubassets.com/498d27cb4d23b50f63a55cd90e819395af53514c0764575c782fefccf194c048/dottorblaster/amake"
---

# amake

A task runner for AI CLI tools. Think `make`, but for dispatching prompts to things like Claude Code, Aider, GitHub Copilot, etc.

You define tasks in a TOML file, each with a prompt and a tool. `amake run <task>` figures out the right CLI invocation and runs it. Tasks can depend on each other, pass captured output downstream, and optionally run inside a [clampdown](https://github.com/89luca89/clampdown) sandbox.

## Install

```
cargo install --path .
```

You'll need Rust 2024 edition (1.85+).

## Quick start

Create an `Amakefile` in your project root:

```toml
[defaults]
tool = "claude-code"

[tasks.create-pr]
prompt = """
Create a PR for the current branch.
Write a clear description based on the diff.
"""
auto_approve = true

[tasks.review]
depends = ["create-pr"]
prompt = "Review the changes in the current branch. Be concise."
```

Then:

```
amake run review
```

This runs `create-pr` first (because `review` depends on it), then `review`. Both use `claude-code` since that's the default.

## Amakefile format

The config file can be called `Amakefile` or `amake.toml`. amake searches upward from the current directory to find it, same as make does.
