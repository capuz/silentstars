---
repo: "thomhurst/Dekaf"
name: "Dekaf"
description: "A native .NET Kafka Client"
readmeQualityOk: true
url: "https://github.com/thomhurst/Dekaf"
homepage: "https://dekaf.tomlonghurst.dev/"
language: "C#"
languages: ["C#"]
languagePcts: [99]
topics: ["dotnet", "kafka"]
stars: 102
forks: 9
openIssues: 5
closedIssues: 1812
watchers: 3
contributors: 8
recentReleases: 0
createdAt: "2026-01-21T15:11:33Z"
lastCommitAt: "2026-12-11T20:00:46Z"
lastReleaseAt: "2026-07-24T13:16:29Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 100
undervaluedScore: 45
maintainers: ["thomhurst", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7b1f9cb42236d0e126b9958aa15264a925f06f6abf362975d0218ed9e1bd5a03/thomhurst/Dekaf"
fundingLinks: ["GITHUB:https://github.com/thomhurst"]
discussionCount: 2
---

# Dekaf - A .NET Kafka Client. Taking the Java out of Kafka.

**Kafka in pure C#, without librdkafka.**

Dekaf is a high-performance, pure C# Apache Kafka client optimized for .NET 10, with compatible package assets for earlier runtimes. Unlike Confluent.Kafka, which wraps the native librdkafka library, Dekaf implements the Kafka wire protocol in C#: no librdkafka, no native interop, no native dependencies.

If you like, or use this library, a sponsor is appreciated.

**[Benchmarks vs Confluent](https://dekaf.tomlonghurst.dev/docs/stress-tests)**

**[View Full Documentation](https://dekaf.tomlonghurst.dev/)**

## Why Dekaf?

Unlike libraries that wrap librdkafka, Dekaf is a native .NET implementation with no delegation to other runtimes and unmanaged code:
