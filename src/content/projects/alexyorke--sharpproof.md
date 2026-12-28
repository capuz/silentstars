---
repo: "alexyorke/SharpProof"
name: "SharpProof"
description: "Check C# contracts at build time. An SMT solver proves them or finds inputs that break them."
readmeQualityOk: true
url: "https://github.com/alexyorke/SharpProof"
language: "C#"
languages: ["C#"]
languagePcts: [94]
topics: ["code-analysis", "csharp", "dotnet", "purity", "roslyn", "roslyn-analyzer", "static-analysis", "effect-system", "side-effects", "smt"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 11
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2024-10-11T18:22:08Z"
lastCommitAt: "2026-12-28T07:58:02Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 72
maintainers: ["alexyorke", "mergify[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/544ece45c764005e160c32b14c0f213efda4ac545cd6c150ef3cb08100df6589/alexyorke/SharpProof"
---

# SharpProof

SharpProof checks C# contracts at build time. An SMT solver proves them, or shows you inputs that break them.

This method looks fine:

```csharp
using SharpProof.Attributes;

public static class Search
{
    public static int Midpoint(int low, int high)
    {
        Contract.Requires(0 <= low && low <= high);
        Contract.Ensures(Contract.Result<int>() >= low && Contract.Result<int>() <= high);
        return (low + high) / 2;
    }
}
```

`dotnet build` fails, with the inputs that overflow `low + high` (help link and claim ID trimmed):

```text
Search.cs(8,9): error SP0051: Refuted postcondition of Search.Midpoint. Counterexample: low = 180530723, high = 2034323932.
```

Change the body to `low + (high - low) / 2` and the build succeeds, with the claim reported as `Proven`.

**[See the showcase](https://github.com/alexyorke/SharpProof/blob/HEAD/docs/showcase.md):** 23 claims about loops, purity, allocations, call preconditions and a checkout total that can go negative.
