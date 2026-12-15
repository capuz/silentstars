---
repo: "BigBang1112/gbx-net"
name: "gbx-net"
description: "General purpose library for Gbx files - data from Nadeo games like Trackmania or Shootmania, written in C#/.NET. It supports high performance serialization and deserialization of 500+ Gbx classes."
readmeQualityOk: true
url: "https://github.com/BigBang1112/gbx-net"
homepage: "https://explorer.gbx.tools"
language: "C#"
languages: ["C#"]
languagePcts: [95]
topics: ["gbx", "gamebox", "parser", "csharp", "trackmania", "maniaplanet", "gbx-parser", "gbx-files", "gbxnet", "shootmania"]
stars: 126
forks: 34
openIssues: 1
closedIssues: 37
watchers: 4
contributors: 17
recentReleases: 0
createdAt: "2020-08-19T00:06:44Z"
lastCommitAt: "2026-12-15T22:52:01Z"
lastReleaseAt: "2020-10-29T14:21:10Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 99
undervaluedScore: 49
maintainers: ["BigBang1112", "TomashuTTTT7"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/288590912/2be5591a-cc4f-4d11-8fab-d6934c9d5da9"
fundingLinks: ["KO_FI:https://ko-fi.com/bigbang1112", "LIBERAPAY:https://liberapay.com/BigBang1112", "CUSTOM:https://paypal.me/bigbang1112"]
discussionCount: 5
---

Welcome to GBX.NET 2!

A general purpose library for Gbx files - data from Nadeo games like Trackmania or Shootmania, written in C#/.NET. It supports high performance serialization and deserialization of 500+ Gbx classes.

GBX.NET is not just a library that can read or write Gbx files, but also **a modding platform** that connects all Nadeo games together. It is exceptionally useful for bulk Gbx data processing, for example, when you want to fix broken sign locator URLs on hundreds of maps.

For any questions, open an issue, join the [GameBox Sandbox Discord server](https://discord.gg/9wAAJvKYyE) or message me via Discord DM: `bigbang1112`

### Benchmark

**0.0266 ms** for **A01-Race**, **159 ms** for **Deep Dip 2** on average with GBX.NET.

Repeated in-memory parsing of the original compressed files, including LZO decompression. Values are mean times per parse. Startup and file I/O are not timed. The [detailed results](https://github.com/BigBang1112/gbx-net/blob/HEAD/Benchmarks/README.md#measured-results) include sample standard deviations.
