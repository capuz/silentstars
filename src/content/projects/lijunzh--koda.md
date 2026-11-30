---
repo: "lijunzh/koda"
name: "koda"
description: "A high-performance AI coding agent built in Rust"
readmeQualityOk: true
url: "https://github.com/lijunzh/koda"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
stars: 15
forks: 4
openIssues: 2
closedIssues: 546
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-03-04T12:20:25Z"
lastCommitAt: "2026-11-30T12:34:47Z"
lastReleaseAt: "2026-04-05T02:49:29Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 100
undervaluedScore: 59
maintainers: ["lijunzh"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1172533339/d7800f31-637a-43a0-8c1e-932f5739afbb"
---

# Koda

**Koda is an AI coding agent for the terminal, on macOS and Linux.** It reads
and edits your project, runs commands in a kernel sandbox, and works with
Claude, OpenAI-compatible servers and local models. One Rust binary.

## Install

```bash
# Homebrew (Apple Silicon Macs and Linux)
brew tap lijunzh/koda
brew install koda

# Cargo (Rust 1.100.0 or newer; also how to install on an Intel Mac)
cargo install koda-cli --locked
```

On an Apple Silicon Mac, Homebrew also installs Koda's desktop app: run
`koda app` once and it puts Koda.app in `~/Applications` and opens it. After
that it's in Launchpad and Spotlight like any app. See [The desktop
app](https://lijunzh.github.io/koda/desktop-app.html).

On Linux, Koda's sandbox needs bubblewrap: `apt install bubblewrap` (or your
distribution's package). Reading PDFs uses poppler, if you want it: `brew
install poppler`, or `apt install poppler-utils`.
[Installation](https://lijunzh.github.io/koda/installation.html) has the
details and building from source.
