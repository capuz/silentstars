---
repo: "dragonsec-ai/ArchUnitNET"
name: "ArchUnitNET"
description: "Architecture testing for C# and .NET. Part of ArchUnitEverything."
readmeQualityOk: true
url: "https://github.com/dragonsec-ai/ArchUnitNET"
language: "C#"
languages: ["C#"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 7
closedIssues: 47
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-08-03T21:59:51Z"
lastCommitAt: "2026-12-26T10:28:15Z"
lastReleaseAt: "2026-08-17T22:36:26Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 87
undervaluedScore: 17
maintainers: ["RobeyBeswick", "LukasNiessen"]
openGraphImageUrl: "https://opengraph.githubassets.com/eee7932080b06aa1490bd01110589d0f848f83abf9ddf1b8cab166e5b9ede79c/dragonsec-ai/ArchUnitNET"
---

# ArchUnit.NET

The canonical repository is [dragonsec-ai/ArchUnitNET](https://github.com/dragonsec-ai/ArchUnitNET).
This implementation was developed by [Robey Beswick](https://github.com/RobeyBeswick) as
ArchUnitSharp and promoted here on 5 October 2026. Its project names and C# namespaces remain
`ArchUnitSharp`. The proposed package transition is documented in the
[migration guide](https://github.com/dragonsec-ai/ArchUnitNET/blob/HEAD/docs/guide/migration.md). The previous implementation,
including its branches and release tags, is preserved in
[Deprecated-ArchUnitNET](https://github.com/LukasNiessen/Deprecated-ArchUnitNET).

Architecture testing for C# and .NET — a fluent, chainable rule DSL over a graph of your project's
files and their dependencies, in the spirit of ArchUnit. A rule reads as a sentence an architect
could write:

    project files in folder 'src/Web' should not depend on files in folder 'src/Persistence'
