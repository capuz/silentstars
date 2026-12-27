---
repo: "sawking-tech/DotNetSolutionKit.Samples"
name: "DotNetSolutionKit.Samples"
description: "Solutions generated from the latest release of DotNetSolutionKit, one branch per combination of flags, each with its CI"
readmeQualityOk: true
url: "https://github.com/sawking-tech/DotNetSolutionKit.Samples"
homepage: "https://dotskit.sawking.tech"
language: "C#"
languages: ["C#"]
languagePcts: [92]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-03T17:40:17Z"
lastCommitAt: "2026-12-27T16:46:16Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 60
maintainers: ["github-actions[bot]", "Vovanda"]
openGraphImageUrl: "https://opengraph.githubassets.com/6e0b892bd88af19b0a21ccc88c6bc7f956f3cac155340083ee1b3052fc4d9952/sawking-tech/DotNetSolutionKit.Samples"
---

# Sample: full

Every flag: the bus with an outbox, Infisical, feature flags, the API diff, access rules over a tenant tree, object storage, ClickHouse, MongoDB and email; three services, the third, Notifications, added by dotskit after the template made the first two.

Generated from [DotNetSolutionKit v4.0.0](https://github.com/sawking-tech/DotNetSolutionKit/releases/tag/v4.0.0) with:

```bash
dotnet new DotNetSolutionKit -N ST -P DotNetSolutionKit.Samples -S Orders --solution --github-cicd true --messaging rabbitmq:outbox -I true --diff-api true --feature-flags true --hierarchy-rules true --storage true --clickhouse true --mongodb true --allow-scripts yes --code-style true
dotnet new DotNetSolutionKit -N ST -P DotNetSolutionKit.Samples -S Billing --messaging rabbitmq:outbox -I true --diff-api true --feature-flags true --storage true --clickhouse true --allow-scripts yes
dotskit init
dotskit new -S Notifications --notify email --messaging rabbitmq:outbox --diff-api true
```

dotskit is the template's tool, SawKing.DotsKit.Tool of the same version; it ran here with --yes and
--allow-dirty, as the folder was a fresh generation, not a git tree.
