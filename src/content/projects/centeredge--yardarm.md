---
repo: "CenterEdge/Yardarm"
name: "Yardarm"
description: "OpenAPI 3 SDK Generator for C#"
readmeQualityOk: true
url: "https://github.com/CenterEdge/Yardarm"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["hacktoberfest", "csharp", "openapi", "hacktoberfest2025"]
stars: 51
forks: 7
openIssues: 17
closedIssues: 60
watchers: 4
contributors: 7
recentReleases: 0
createdAt: "2020-07-30T03:44:35Z"
lastCommitAt: "2026-12-13T18:08:50Z"
lastReleaseAt: "2022-01-14T20:25:22Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 91
undervaluedScore: 44
maintainers: ["brantburnett", "Copilot"]
openGraphImageUrl: "https://opengraph.githubassets.com/fb50666a7f7b5cc89640c54fe9e2b3edce54ae46753dab7edea244b6c912fbe1/CenterEdge/Yardarm"
---

# Yardarm

Yardarm is an OpenAPI 3 SDK Generator for C#. It provides various tools that will generate an SDK for a valid OpenAPI specification.

## Project Goals

- Present a .NET SDK that uses modern .NET/C# paradigms
- High performance, both for generating SDKs and SDK consumers
- Highly extensible
- Mitigate backward compatibility issues as new SDKs are generated from new versions of an OpenAPI specification

## Features

- Works with valid OpenAPI 3 specs, in JSON or YAML format
- Many generation options
  - Command Line Application
  - Docker Image
  - In-code via library
  - .NET Global Tool
  - MSBuild SDK
- Generates a SDK using modern C# patterns and practices as follows:
  - Asynchronous methods with cancellation tokens
  - Nullable reference types
  - Polymorphism
  - Interfaces with concrete implementations
  - XML documentation for IntelliSense
  - Portable PDBs with embedded source code
- Fast SDK generation
  - Doesn't make C# files on disk and run MSBuild
  - Uses Roslyn to directly generate AST and compile in memory
- Built-in NuGet support
  - Generate valid `.nupkg` files directly, with correct dependencies
  - Target multiple framework versions in one package…
