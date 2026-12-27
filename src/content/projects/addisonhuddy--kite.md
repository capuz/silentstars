---
repo: "addisonhuddy/kite"
name: "kite"
description: "Ultra-lightweight Kafka CLI inspired by kcat. Designed for agents and humans. Written in Zig. All in about a 1MB binary, no JVM."
readmeQualityOk: true
url: "https://github.com/addisonhuddy/kite"
language: "Zig"
languages: ["Zig"]
languagePcts: [65]
topics: ["agents", "cli", "kafka", "zig", "ai-agents", "apachekafka", "unix"]
stars: 13
forks: 2
openIssues: 0
closedIssues: 90
watchers: 1
contributors: 1
recentReleases: 8
createdAt: "2026-09-12T11:37:40Z"
lastCommitAt: "2026-12-27T15:28:00Z"
lastReleaseAt: "2026-12-19T15:27:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 57
maintainers: ["addisonhuddy", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ee55c0b9dfa2ebdfaf0bfb1624e1e536c1c931ba7483e48a212e42f44f78193d/addisonhuddy/kite"
---

**kite is a small Kafka CLI for scripts, CI, and AI agents.** Produce from
stdin, consume to stdout, manage topics, and inspect consumer group lag. It
speaks the Kafka protocol directly from a single Zig binary: no JVM,
librdkafka, or daemon.

## Install

With Homebrew:

```sh
brew install addisonhuddy/tap/kite
```

Or use the standalone installer:

```sh
curl -fsSL https://raw.githubusercontent.com/addisonhuddy/kite/main/install.sh | sh
kite --version
```

To pin v0.7.0, pass `--version v0.7.0` after `sh -s --`.
The installer verifies release checksums. Binaries are available for Linux
and macOS on x86_64 and arm64. See [Releases](https://github.com/addisonhuddy/kite/releases)
and [installation options](https://github.com/addisonhuddy/kite/wiki/Installation) for pinned installs,
source builds, updates, and shell completions.

Install the agent skill with `npx skills add addisonhuddy/kite`.
