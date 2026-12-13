---
repo: "fazaimron27/cliamp-plugin-discord-rpc"
name: "cliamp-plugin-discord-rpc"
description: "Discord Rich Presence for Cliamp."
readmeQualityOk: true
url: "https://github.com/fazaimron27/cliamp-plugin-discord-rpc"
homepage: "https://www.cliamp.stream"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["cliamp", "discord-rpc"]
stars: 7
forks: 0
openIssues: 1
closedIssues: 54
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-08-13T11:30:39Z"
lastCommitAt: "2026-12-13T19:20:42Z"
lastReleaseAt: "2026-09-28T03:33:50Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 94
undervaluedScore: 65
maintainers: ["fazaimron27"]
openGraphImageUrl: "https://opengraph.githubassets.com/d89062a06f0fc6734fbc808b4313d5cf5a1787356b27bb16b4853c010be01989/fazaimron27/cliamp-plugin-discord-rpc"
---

# Cliamp Discord RPC Plugin

Discord Rich Presence for [Cliamp](https://www.cliamp.stream/). The plugin hands
playback snapshots to the `cliamp-rpcd` daemon, which forwards them to the local
Discord desktop client. The current Cliamp release, 2.5, loads the Lua plugin.
Cliamp 3, the next major release, loads the WebAssembly plugin and is not out
yet. Both publish the same snapshot over the same retained IPC topic, so the
daemon is the same either way.

> **Note**
>
> This project is currently developed and tested only on Linux. Prebuilt daemon
> releases are available for `x86_64`/`amd64` and `aarch64`/`arm64`.

This README covers using the plugin: install, run, configure, troubleshoot.
Building and internals live under [`docs/`](https://github.com/fazaimron27/cliamp-plugin-discord-rpc/blob/HEAD/docs/) —
[Building from source](https://github.com/fazaimron27/cliamp-plugin-discord-rpc/blob/HEAD/docs/building.md), [Architecture](https://github.com/fazaimron27/cliamp-plugin-discord-rpc/blob/HEAD/docs/architecture.md),
and [Releasing](https://github.com/fazaimron27/cliamp-plugin-discord-rpc/blob/HEAD/docs/releasing.md) for maintainers.

---
