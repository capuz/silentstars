---
repo: "nsail-ar/nsail-stack"
name: "nsail-stack"
description: "NSail Stack: a .NET modular-monolith framework (messaging, data, security, Blazor + React clients)."
readmeQualityOk: true
url: "https://github.com/nsail-ar/nsail-stack"
language: "C#"
languages: ["C#"]
languagePcts: [86]
topics: ["blazor", "claude-code", "dotnet", "efcore", "modular-monolith", "react", "source-generators"]
stars: 5
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-10-04T01:46:47Z"
lastCommitAt: "2026-12-29T13:33:53Z"
lastReleaseAt: "2026-11-20T07:42:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 47
maintainers: ["nsail-software", "leonardoporro"]
openGraphImageUrl: "https://opengraph.githubassets.com/293485aa144bfb5acce0d5781f955a9494078b372611dcee22c54a0264f66d6f/nsail-ar/nsail-stack"
---

# NSail Stack

A framework for modular monoliths on .NET 11. You declare an operation once, as a message, and
the Stack derives the rest of it: the HTTP endpoint, the dependency-injection wiring, the typed
client a Blazor page sends it through, the TypeScript a React client imports, and the permission
it demands. Data runs on EF Core over PostgreSQL; the UI is Blazor components (MudBlazor
underneath, never in your API) and React packages that speak the same messages.

It is the foundation of the [NSail](https://github.com/nsail-ar) products, published here as MIT
NuGet packages.

> **Status: pre-release (0.x).** Every merge to `main` ships a new version. The API still moves;
> pin a version and read the changes before you bump it.
