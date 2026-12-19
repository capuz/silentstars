---
repo: "alexyorke/SharpProof"
name: "SharpProof"
description: "Bounded symbolic C# analysis platform for purity, invariants, runtime hazards, ownership/resource facts, and Z3-backed proofs."
readmeQualityOk: true
url: "https://github.com/alexyorke/SharpProof"
language: "C#"
languages: ["C#"]
languagePcts: [96]
topics: ["code-analysis", "csharp", "dotnet", "functional-programming", "purity", "roslyn", "roslyn-analyzer", "static-analysis", "effect-system", "program-analysis"]
stars: 9
forks: 0
openIssues: 1
closedIssues: 9
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2024-10-11T18:22:08Z"
lastCommitAt: "2026-12-19T09:35:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 71
maintainers: ["alexyorke", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d66144243928a7c1c684c71954495adf6de4efe31a04830a7bfadfc883c7ebf7/alexyorke/SharpProof"
---

# SharpProof

SharpProof checks C# contracts at build time with an SMT solver. Add one package to an SDK-style project, write contracts as ordinary C# calls and attributes, and every build reports which of them hold.

**This is an early preview and it has many bugs.** Treat a reported issue as a lead: turn it into a test case (your AI tool of choice can help) that demonstrates the specific failure. `Proven` is conditional on the modeled language subset and recorded assumptions. `Refuted` requires a replayable violation. `Unknown` is an accountable result, not success. See [semantics](https://github.com/alexyorke/SharpProof/blob/HEAD/SEMANTICS.md) and [coverage and limits](https://github.com/alexyorke/SharpProof/blob/HEAD/docs/coverage-and-limits.md).

**Status:** version `1.0.0-preview.2` is not on nuget.org yet. Until it is, [pack this checkout](https://github.com/alexyorke/SharpProof/blob/HEAD/docs/getting-started.md#obtain-this-checkouts-packages) to try it.
