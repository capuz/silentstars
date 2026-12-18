---
repo: "addisonhuddy/kite"
name: "kite"
description: "Ultra-lightweight Kafka CLI for agents and shell pipelines. One ~900 KB Zig binary, no JVM."
readmeQualityOk: true
url: "https://github.com/addisonhuddy/kite"
language: "Zig"
languages: ["Zig"]
languagePcts: [75]
topics: ["agents", "cli", "kafka", "zig", "ai-agents", "apachekafka", "unix"]
stars: 9
forks: 1
openIssues: 12
closedIssues: 67
watchers: 1
contributors: 1
recentReleases: 8
createdAt: "2026-09-12T11:37:40Z"
lastCommitAt: "2026-12-18T05:42:34Z"
lastReleaseAt: "2026-12-01T15:35:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 92
undervaluedScore: 57
maintainers: ["addisonhuddy", "dependabot[bot]", "devin-ai-integration[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/487388b463e684a90c300edbaa5b6f47d253b2ac771a15bd868866814bf1210d/addisonhuddy/kite"
---

/\
    /||\
   / || \
  /  ||  \
 &lt;===++===&gt;
  \  ||  /
   \ || /
    \||/
     \/
      \
       )-&gt;&lt;
      (
       )-&gt;&lt;
      (

**kite is a small Kafka CLI for scripts, CI, and AI agents.** Produce from
stdin, consume to stdout, manage topics, and inspect consumer group lag. It
speaks the Kafka protocol directly from a single Zig binary: no JVM,
librdkafka, or daemon.

## Install

```sh
curl -fsSL https://raw.githubusercontent.com/addisonhuddy/kite/main/install.sh | sh
kite --version
```

To pin the current release, pass `--version v0.5.1` after `sh -s --`.
The installer verifies release checksums. Binaries are available for Linux
and macOS on x86_64 and arm64. See [Releases](https://github.com/addisonhuddy/kite/releases)
and [installation options](https://github.com/addisonhuddy/kite/wiki/Installation) for pinned installs,
source builds, updates, and shell completions.

## Quickstart

Use brackets for IPv6 brokers, as in `kite topic list -b '[::1]:9092'`.
For TLS, use a DNS name covered by the broker certificate.
Named cluster settings override matching environment variables before validation.
