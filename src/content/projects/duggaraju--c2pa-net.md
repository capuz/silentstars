---
repo: "duggaraju/c2pa.net"
name: "c2pa.net"
description: ".NET bindings for c2pa Rust library."
readmeQualityOk: true
url: "https://github.com/duggaraju/c2pa.net"
language: "C#"
languages: ["C#"]
languagePcts: [100]
stars: 8
forks: 2
openIssues: 4
closedIssues: 12
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-08-04T18:43:52Z"
lastCommitAt: "2026-12-29T00:14:01Z"
lastReleaseAt: "2026-03-11T22:16:56Z"
status: "thriving"
tags: []
healthScore: 93
undervaluedScore: 76
maintainers: ["github-actions[bot]", "duggaraju", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/03fcee73195b4810c55accc800f061437b11c770432c386fbbcf0ed5ce1a6311/duggaraju/c2pa.net"
---

# c2pa.net

.NET bindings for c2pa [Rust](https://github.com/contentauth/c2pa-rs) library.

## Description

This repository provides a .NET-friendly API surface over the native `c2pa_c` C ABI exposed by the upstream c2pa-rs project.

- **Interop bindings are generated automatically**: the build runs the `clangsharppinvokegenerator` .NET tool (ClangSharp P/Invoke Generator) against the `c2pa.h` header and emits platform-specific binding files under `lib/Bindings/*`. The dispatcher in `lib/C2paBindings.cs` selects the correct platform/architecture implementation at runtime.
- **Typed models are generated from JSON Schema for safety**: a cross-platform MSBuild target runs pinned quicktype to convert the C2PA Builder, Reader, Settings, and standard assertion schemas into committed `System.Text.Json` models. This keeps normal builds independent of Node.js while retaining compile-time checks and IntelliSense.

## Usage

The `Reader` and `Builder` classes have **strongly-typed models generated from JSON Schema**.
