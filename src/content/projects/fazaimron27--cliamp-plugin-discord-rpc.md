---
repo: "fazaimron27/cliamp-plugin-discord-rpc"
name: "cliamp-plugin-discord-rpc"
description: "Discord Rich Presence for Cliamp."
readmeQualityOk: true
url: "https://github.com/fazaimron27/cliamp-plugin-discord-rpc"
homepage: "https://www.cliamp.stream"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["cliamp", "discord-rpc"]
stars: 7
forks: 0
openIssues: 7
closedIssues: 39
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-08-13T11:30:39Z"
lastCommitAt: "2026-12-12T21:29:08Z"
lastReleaseAt: "2026-09-28T03:33:50Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 91
undervaluedScore: 63
maintainers: ["fazaimron27"]
openGraphImageUrl: "https://opengraph.githubassets.com/d89062a06f0fc6734fbc808b4313d5cf5a1787356b27bb16b4853c010be01989/fazaimron27/cliamp-plugin-discord-rpc"
---

# Cliamp Discord RPC Plugin

Discord Rich Presence for [Cliamp](https://www.cliamp.stream/). The plugin hands
playback snapshots to the `cliamp-rpcd` daemon, which forwards them to the local
Discord desktop client. Cliamp 3 loads the WebAssembly plugin; Cliamp 2.x loads
the Lua plugin. Both publish the same snapshot over the same retained IPC topic,
so the daemon is the same either way.

> **Note**
>
> This project is currently developed and tested only on Linux. Prebuilt daemon
> releases are available for `x86_64`/`amd64` and `aarch64`/`arm64`.

This README covers using the plugin: install, run, configure, troubleshoot.
Building and internals live under [`docs/`](https://github.com/fazaimron27/cliamp-plugin-discord-rpc/blob/HEAD/docs/) —
[Building from source](https://github.com/fazaimron27/cliamp-plugin-discord-rpc/blob/HEAD/docs/building.md) and
[Architecture](https://github.com/fazaimron27/cliamp-plugin-discord-rpc/blob/HEAD/docs/architecture.md).

## Compatibility

One thing decides which half of the plugin you install, and it is the Cliamp
version you have:
