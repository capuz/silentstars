---
repo: "AditiKraft/Krafter"
name: "Krafter"
description: "A modern .NET 10 full-stack platform built with Vertical Slice Architecture (VSA), multi-tenancy, and Blazor WebAssembly — designed for efficient AI-assisted feature development."
readmeQualityOk: true
url: "https://github.com/AditiKraft/Krafter"
homepage: "https://getkrafter.dev/"
language: "C#"
languages: ["C#"]
languagePcts: [90]
topics: ["blazor", "dotnet", "multitenant", "permissions", "vertical-slice-architecture"]
stars: 95
forks: 16
openIssues: 3
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-10-09T15:35:29Z"
lastCommitAt: "2026-12-29T05:36:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 47
maintainers: ["iambipinpaul"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1073079185/ef88be90-eb8a-4378-b894-72a6f26f2fed"
discussionCount: 1
---

# Krafter

> A modern .NET 10 full-stack **project template** for building multi-tenant SaaS applications with Vertical Slice Architecture (VSA), Hybrid Blazor, and AI-friendly structure.

## ⚡ Start Here — Install the Template, Then Create Your App

> **Krafter is used via `dotnet new`.**
>
> You do **not** clone this repository to start an application.
> Clone it only if you want to [contribute to the template itself](#-contributing--template-development).

```bash
# 1. Install the template pack (one-time)
dotnet new install AditiKraft.Krafter.Templates

# 2. Create a new app
dotnet new krafter -n MyApp            # Split Host (separate API + UI)
dotnet new krafter-single -n MyApp     # Single Host (combined)

# 3. Run it
cd MyApp
dotnet run --project aspire/MyApp.Aspire.AppHost/MyApp.Aspire.AppHost.csproj
```

### Template Variants

Krafter ships as a `dotnet new` template pack with two hosting models:
