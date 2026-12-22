---
repo: "ppn-systems/nalix"
name: "nalix"
description: "Nalix — A low-latency binary networking framework for .NET game servers and realtime systems (Native AOT compatible, source generators, binary packet protocol, cross-platform)."
readmeQualityOk: true
url: "https://github.com/ppn-systems/nalix"
homepage: "https://docs.ppnsys.com"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["csharp", "dotnet", "dotnetcore", "nalix", "network", "open-source", "sdk", "tcp", "udp", "lz4"]
stars: 54
forks: 15
openIssues: 0
closedIssues: 45
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2024-12-26T03:14:17Z"
lastCommitAt: "2026-12-22T10:38:22Z"
lastReleaseAt: "2026-06-20T13:48:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 58
maintainers: ["phcnguyen", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/908419327/4b3117a0-d378-4188-bf31-fdce43bcb419"
fundingLinks: ["GITHUB:https://github.com/ppn-systems"]
discussionCount: 2
---

---

**Nalix** is low-latency binary realtime networking for .NET 10 and .NET 11 — for Blazor WebAssembly, MAUI and game servers — with a pooled, near-zero-allocation hot path (~56 B per message on the server over TCP, the lowest of the frameworks measured below) and built-in X25519 + AEAD encryption.

You define packets as plain C# classes, write handlers keyed by opcode, and talk to the server over TCP, UDP or WebSocket from the Nalix client SDK. There is no HTTP layer in between.

## Table of Contents

- [Features](#-features)
- [Why Nalix](#-why-nalix)
- [Benchmarks](#-benchmarks)
- [Quick Start](#-quick-start)
- [Samples](#-samples)
- [Requirements](#-requirements)
- [Architecture](#%EF%B8%8F-architecture)
- [Packages](#-nuget-packages)
- [Installation](#-installation)
- [Contributing](#%EF%B8%8F-contributing)
- [Security](#%EF%B8%8F-security)
- [License](#-license)

---
