---
repo: "ARKlab/Ark.Tools"
name: "Ark.Tools"
description: "Ark set of helper libraries"
readmeQualityOk: true
url: "https://github.com/ARKlab/Ark.Tools"
language: "C#"
languages: ["C#"]
languagePcts: [90]
topics: ["csharp", "csharp-library", "netcore", "aspnetcore", "simpleinjector", "nodatime", "polly", "nlog", "dapper"]
stars: 40
forks: 11
openIssues: 4
closedIssues: 53
watchers: 13
contributors: 17
recentReleases: 0
createdAt: "2018-07-05T13:13:28Z"
lastCommitAt: "2026-12-10T17:43:58Z"
lastReleaseAt: "2024-08-06T12:56:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 98
undervaluedScore: 55
maintainers: ["AndreaCuneo", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f037ca767c802ea32b47d9397f98a65f5da9e5c58dc9764b64d091a7469fd110/ARKlab/Ark.Tools"
---

# Ark.Tools

This is a set of core libraries developed and maintained by Ark as a set of helper or extensions of the libraries Ark chooses to use in their LOB applications.

## Repository Structure

- **src/** - Source code organized by category:
  - **common/** - Core common packages (Ark.Tools.Core, Ark.Tools.NLog, Ark.Tools.Sql, etc.)
  - **aspnetcore/** - ASP.NET Core packages (Ark.Tools.AspNetCore.*)
  - **resourcewatcher/** - Resource Watcher packages (Ark.Tools.ResourceWatcher.*)
- **samples/** - Sample applications and the Ark.ReferenceProject demonstrating library usage
- **test/** - Unit and integration tests for individual packages (reserved for future use)
- **docs/** - Documentation including migration guides

## Getting Started

All libraries are provided via NuGet.

**Supported Frameworks:**
- .NET 10.0

### Sample Applications

To see the libraries in action, check out the sample applications in the `samples/` folder:
