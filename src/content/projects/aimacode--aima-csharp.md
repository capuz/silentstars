---
repo: "aimacode/aima-csharp"
name: "aima-csharp"
description: "C# implementations of the algorithms of Russell and Norvig's \"Artificial Intelligence: A Modern Approach\""
readmeQualityOk: true
url: "https://github.com/aimacode/aima-csharp"
homepage: "https://aima.cs.berkeley.edu/"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["aima", "artificial-intelligence", "csharp", "aimacode", "algorithms", "russell-norvig"]
stars: 191
forks: 86
openIssues: 0
closedIssues: 7
watchers: 30
contributors: 8
recentReleases: 0
createdAt: "2016-06-11T00:49:33Z"
lastCommitAt: "2026-12-01T23:54:31Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 100
undervaluedScore: 46
maintainers: ["dmeoli"]
openGraphImageUrl: "https://opengraph.githubassets.com/bdf792e2d305cc9a4d9d6edf3d12b00a51bcab6036ea713298e0ebd549b387f6/aimacode/aima-csharp"
---

# aima-csharp [](https://github.com/aimacode/aima-csharp/actions/workflows/tests.yml) [](LICENSE)

C# code for the book *[Artificial Intelligence: A Modern Approach](https://aima.cs.berkeley.edu)*.

## Installation

The code needs the [.NET SDK](https://dotnet.microsoft.com/download) 10 or later. The library is the project `aima` (namespaces `aima.core...`), and its tests, written with xUnit, are the project `aima.Tests`; the data sets come from [aima-data](https://github.com/aimacode/aima-data), a submodule:

```sh
git clone --recurse-submodules https://github.com/aimacode/aima-csharp.git
cd aima-csharp
dotnet test aima.Tests/aima.Tests.csproj
```

To use the library from a project of your own, add a reference to it:

```sh
dotnet add <your-project>.csproj reference <path-to>/aima-csharp/aima/aima.csproj
```
