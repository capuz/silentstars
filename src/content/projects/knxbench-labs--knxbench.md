---
repo: "KNXBench-Labs/KNXBench"
name: "KNXBench"
description: "KNXBench: A free, open-source, cross-platform KNX engineering tool born from a Linux user's refusal to accept Windows dependency. Powered by AI, questionable life choices, billions of tokens, and enough caffeine to automate a small country."
readmeQualityOk: true
url: "https://github.com/KNXBench-Labs/KNXBench"
homepage: "https://knxbench.com/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [66, 28]
topics: ["docker", "docker-image", "ets", "gui", "knx", "knx-client", "knx-ip"]
stars: 12
forks: 4
openIssues: 6
closedIssues: 42
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-10-08T12:42:12Z"
lastCommitAt: "2026-12-24T12:33:58Z"
lastReleaseAt: "2026-10-18T11:48:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 62
maintainers: ["KNXBench-Labs"]
openGraphImageUrl: "https://opengraph.githubassets.com/e75b0774dec9d9de5c06f38ccc496304d2cb14d91e0f3737515878ac6d858a10/KNXBench-Labs/KNXBench"
---

Import ETS projects, edit them with undo, document them and watch the bus talk —
  in your browser, or natively on Linux.

> **Warning**
>
> **KNXBench is alpha software.** It works, it is tested, and it will still change under
> your feet. Keep backups of every project you would miss — a KNX project is the map of a
> building somebody paid for.

## What is this?

KNXBench is an independent, open-source engineering application for **KNX** building
automation — the wired standard behind a great many light switches, blinds and heating
valves. It is made for integrators, electricians and the occasional homeowner with more
switch actuators than sense.

Bring an ETS project (`.knxproj`) or start from scratch. KNXBench shows every device,
address and link in one place, lets you change them with undo, writes the paperwork for
you, and listens to the bus over KNXnet/IP. No Windows VM required just to look up a
group address.

It is not a copy of ETS and doesn't pretend to be one: it reads ETS project files,
preserves unsupported source data where technically possible, and reports the limits.
Retained bytes are not a promise of complete ETS semantics.
