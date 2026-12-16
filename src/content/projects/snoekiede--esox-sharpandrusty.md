---
repo: "snoekiede/Esox.SharpAndRusty"
name: "Esox.SharpAndRusty"
description: "Esox.SharpAndRusty is a production-ready C# library bringing Rust-inspired Result<T, E> error handling to .NET."
readmeQualityOk: true
url: "https://github.com/snoekiede/Esox.SharpAndRusty"
language: "C#"
languages: ["C#"]
languagePcts: [100]
stars: 7
forks: 0
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-11-24T14:57:54Z"
lastCommitAt: "2026-12-16T13:45:39Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 95
undervaluedScore: 70
maintainers: ["snoekiede"]
openGraphImageUrl: "https://opengraph.githubassets.com/921f2e86b1efd78f6b505a28b12b1571830679d91e5b64b8c21581011d600117/snoekiede/Esox.SharpAndRusty"
discussionCount: 1
---

# Esox.SharpAndRusty

A production-focused C# library that brings Rust-inspired patterns to .NET, including `Result<T, E>` for type-safe error handling and `Option<T>` for representing optional values explicitly.

## Features

- ✅ **Type-Safe Error Handling**: Explicitly represent success and failure states in your type signatures
- ✅ **Option Type**: Rust-inspired `Option<T>` for representing optional values explicitly
- ✅ **Rust-Inspired API**: Familiar patterns for developers coming from Rust or functional programming
- ✅ **Rich Error Type**: Rust-inspired `Error` type with context chaining, metadata, and error categorization
- ✅ **Zero Overhead**: `Result<T,E>` is a `readonly struct` for minimal allocation pressure
- ✅ **ExtendedResult<T,TE>**: Record-based alternative with sealed `Success`/`Failure` subtypes for exhaustive C# switch expressions and structural equality
- ✅ **Functional Composition**: Chain operations with `Map`, `Bind`, `MapError`, and `OrElse`
- ✅ **Railway-Oriented Programming**: Build flat success/failure pipelines with `Bind`, `Map`, `Ensure`, `Tap`, `MapError`, and `OrElse` (see [Railway-Oriented Programming](#-railway-oriented-programming))
- ✅ **Error…
