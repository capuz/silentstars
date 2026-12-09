---
repo: "Aaronontheweb/Akka.Durable"
name: "Akka.Durable"
description: "Durable entities, workflows, and agents"
readmeQualityOk: true
url: "https://github.com/Aaronontheweb/Akka.Durable"
language: "C#"
languages: ["C#"]
languagePcts: [96]
stars: 7
forks: 0
openIssues: 4
closedIssues: 11
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-06T15:53:03Z"
lastCommitAt: "2026-12-09T17:09:45Z"
lastReleaseAt: "2026-11-19T06:40:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 57
maintainers: ["Aaronontheweb", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6902697759a5e89628255e805d0e3876e9f7940412e73815113270f20aa4648c/Aaronontheweb/Akka.Durable"
---

# Akka.Durable

> **Note**
>
> Akka.Durable is a proof of concept, not an official Akka.NET project. It is published as `Aaron.Akka.Durable` because the `Akka.*` NuGet prefix is reserved for official Akka.NET packages. Expect breaking changes between releases.

Akka.Durable gives you event-sourced entities on Akka.NET. Define their behavior with pure `Decide` and `Evolve` functions, describe outside work as effect records, then send commands through typed references. The runtime handles persistence, recovery, and routing in local or clustered deployments. Callers can wait for an entity's state, or watch it, without polling.

## Inject it. Send a message.

**Entity reference factories are .NET DI services.** Call `AddDurableEntities()` at startup, then inject `IEntityRefs<InvoiceCommand>` into any controller, hosted service, or application service:
