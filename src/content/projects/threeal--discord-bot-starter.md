---
repo: "threeal/discord-bot-starter"
name: "discord-bot-starter"
description: "Minimal template for a Discord bot in Rust, with checks and releases automated"
readmeQualityOk: true
url: "https://github.com/threeal/discord-bot-starter"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["discord", "discord-bot", "discord-bot-template", "template", "templates", "rust", "serenity"]
stars: 6
forks: 4
openIssues: 0
closedIssues: 54
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-11-08T15:21:29Z"
lastCommitAt: "2027-01-02T10:40:48Z"
lastReleaseAt: "2024-12-17T07:50:39Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 82
undervaluedScore: 61
maintainers: ["dependabot[bot]", "threeal"]
openGraphImageUrl: "https://opengraph.githubassets.com/de1233a70d2b64647732a6398d11e7f80590f849a5ed0b4072d1a3e4542ee4ea/threeal/discord-bot-starter"
discussionCount: 2
---

# Discord Bot Starter

A minimal template for building a [Discord](https://discord.com/) bot with slash commands in [Rust](https://www.rust-lang.org/) using [serenity](https://github.com/serenity-rs/serenity), set up so that formatting, linting, tests, and releases take care of themselves.

## What You Get

- **On every commit** — a pre-commit hook type-checks the code, fixes what [Clippy](https://doc.rust-lang.org/clippy/), rustfmt, and [dprint](https://dprint.dev/) can fix in place, and stops the commit when something is left for you to fix.
- **On every pull request and push to `main`** — the Check workflow runs the same hook across all files, and runs the tests with 100% coverage required.
- **On every tag you push** — the Release workflow checks that the tag matches the version in `Cargo.toml`, creates a draft GitHub release, then builds a statically linked binary for x86_64 Linux and attaches it to the draft.
- **Every day** — [Dependabot](https://docs.github.com/en/code-security/dependabot) opens pull requests to update Cargo dependencies, GitHub Actions, and the Rust toolchain.
