---
repo: "CorentinGS/ZaString"
name: "ZaString"
description: "ZaString is a high-performance, zero-allocation string manipulation library for C# that uses Span<T> and ReadOnlySpan<T> for optimal memory efficiency. Built for .NET 9.0+, it provides a fluent API for building strings without heap allocations."
readmeQualityOk: true
url: "https://github.com/CorentinGS/ZaString"
language: "C#"
languages: ["C#"]
languagePcts: [100]
stars: 17
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2025-07-16T21:12:34Z"
lastCommitAt: "2026-12-28T12:12:43Z"
lastReleaseAt: "2025-11-19T23:59:11Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 71
undervaluedScore: 32
maintainers: ["CorentinGS", "webbrain-one"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1021080817/7aeae337-5312-47d2-8d1a-bfcf07be9d95"
---

# ZaString

ZaString is a high-performance, zero-allocation string toolbox for modern .NET applications. It provides stack-first,
Span-based builders and helpers so you can assemble, format and encode strings with predictable, allocation-free
performance.

## 🚀 Why ZaString?

ZaString is built for scenarios where every allocation matters. If you're writing high-frequency, low-latency
services, middleware, or hotspots that produce a lot of transient strings (logging, serialization, templating),
ZaString helps keep GC pressure low while staying familiar and idiomatic to C# developers.

Key highlights:

- **Zero allocation**: Stack-first, Span-backed APIs avoid ephemeral heap allocations
- **High performance**: Faster than standard `StringBuilder` in many scenarios (see benchmarks)
- **Fluent ergonomic API**: Chainable methods for simple building and complex formatting
- **UTF‑8 support**: Write bytes directly when you need to emit UTF‑8
- **Escape helpers**: Ready-to-use JSON, HTML, CSV, URL escaping utilities
- **Interpolated string handlers**: Integrates with C# interpolation for zero-cost formatting

## 📦 Installation

Install from NuGet:
