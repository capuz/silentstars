---
repo: "mforce/cluckwork"
name: "cluckwork"
description: "Self-hosted egg farm management: daily production by grade, FIFO egg-lot traceability, sales and stock."
readmeQualityOk: true
url: "https://github.com/mforce/cluckwork"
language: "C#"
languages: ["C#", "TypeScript"]
languagePcts: [47, 38]
topics: ["agritech", "aspnetcore", "docker", "dotnet", "efcore", "egg-production", "farm-management", "multi-tenant", "postgresql", "poultry"]
stars: 15
forks: 3
openIssues: 24
closedIssues: 573
watchers: 0
contributors: 4
recentReleases: 4
createdAt: "2026-07-15T04:23:33Z"
lastCommitAt: "2026-12-13T19:19:40Z"
lastReleaseAt: "2026-10-07T02:16:56Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 56
maintainers: ["mforce", "dependabot[bot]", "cluckwork-lockfix[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/77696b20235d23c741da711f4d50eecdf29454bb80eed50177d2e653a177c9c1/mforce/cluckwork"
---

# Cluckwork

Cluckwork is a poultry egg-farm management system for layer operations. A farm
can record daily production, track egg lots from collection to sale, manage
sales and customers, and monitor hen-day rate, saleable percentage, and stock
on hand.

When the Dashboard flags a house as unreported, you count, grade, and submit
the day. That creates its egg lots and updates the Dashboard totals.

The Dashboard brings the morning brief, collection status, stock by grade,
recent orders (for roles with sales access), and the Lay rate trend onto one
screen.

Daily entry separates collection and grading counts for one flock and day. It
shows the sellable target and whether the graded count balances.

- Backend: C# / .NET 10 (ASP.NET Core minimal APIs), PostgreSQL (EF Core)
- Frontend: React 19 and Vite (TypeScript), served by the API in production

The API and the built SPA ship together in a single app container on one
origin, with no CORS. PostgreSQL and Redis run alongside it as separate
services.

## Run it

### Local development with Aspire

Aspire is the preferred full-stack development path. Prerequisites: the .NET 10
SDK, Node 26+, Docker, and Aspire CLI 17.0.
