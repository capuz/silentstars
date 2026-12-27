---
repo: "acta-dotnet/acta"
name: "acta"
description: "One runtime for jobs & workflows in .NET. Start with a background job, grow into durable workflows, keep your database. Free, Apache-2.0."
readmeQualityOk: true
url: "https://github.com/acta-dotnet/acta"
homepage: "https://useacta.net"
language: "C#"
languages: ["C#"]
languagePcts: [73]
topics: ["background-jobs", "csharp", "dotnet", "durable-execution", "hangfire-alternative", "job-queue", "postgresql", "sql-server", "sqlite", "durable-workflows"]
stars: 65
forks: 5
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 6
createdAt: "2026-07-18T12:22:00Z"
lastCommitAt: "2026-12-27T10:34:23Z"
lastReleaseAt: "2026-11-08T23:36:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 38
maintainers: ["marko444"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1304884844/51a0b0b1-b61a-451c-88f2-d946b0e41854"
---

# Acta

**One runtime for jobs & workflows.**

Start with a background job.
Grow into durable workflows.
Keep your database.

[Get started](https://useacta.net/start) | [Learn](https://useacta.net/learn) | [Features](https://useacta.net/features) | [Documentation](https://github.com/acta-dotnet/acta/blob/HEAD/docs/README.md) | [For AI assistants](https://useacta.net/llms.txt)

---

Acta runs jobs and workflows inside your .NET app, as plain C# methods.
Every job, step, wait, and schedule is a row in the PostgreSQL, SQL Server, or SQLite database you already have, so you can ask SQL what happened.
There is no broker, sidecar, or separate server to run.
It is free under Apache-2.0: no paid edition, no feature limits.

> **Stable since 1.0.0.** The data model is frozen: the schema and the persisted codes change only by additive migrations, so every upgrade runs on the database you have.
> Storage a release candidate provisioned is drained and provisioned again first: the [release notes](https://github.com/acta-dotnet/acta/blob/HEAD/docs/release-notes.md#100) give the steps, which drop only what Acta created.
> Bring a real workload; the evidence behind each tag is in the repository.
