---
repo: "rbrands/robert-brands-com"
name: "robert-brands-com"
description: "Personal CMS with ASP.NET 10.0"
readmeQualityOk: true
url: "https://github.com/rbrands/robert-brands-com"
language: "C#"
languages: ["C#", "HTML"]
languagePcts: [39, 36]
topics: ["asp-net-core-razor-pages", "bootstrap4", "responsive-web-design", "cosmos-db", "flurl", "asp-net-core", "cms"]
stars: 5
forks: 0
openIssues: 3
closedIssues: 22
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2020-05-20T14:25:13Z"
lastCommitAt: "2026-12-04T20:30:47Z"
lastReleaseAt: "2020-06-11T12:56:29Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 89
undervaluedScore: 55
maintainers: ["dependabot[bot]", "claude", "rbrands"]
openGraphImageUrl: "https://opengraph.githubassets.com/a6a5509e238fd69ac2319bd5801453b282c4345e28a0a6df4038fe32a863a3d6/rbrands/robert-brands-com"
---

# Personal CMS for robert-brands.com

This site is my personal website and provides a very simple CMS. I use it to share photos, roadbike tracks, travel tips, etc. But first of all, it demonstrates some features around development with:

- .NET 10 / ASP.NET Core with server-rendered Razor Pages
- Authentication with Microsoft Entra ID
- NoSQL database Azure Cosmos DB
- Markdown content in private Azure Blob Storage, rendered with Markdig
- Azure App Service on Linux with deployment slots
- Responsive Design with Bootstrap
- GitHub Actions

Feel free to use it as a start for your own development or to understand and see examples of the mentioned technologies.

For further documentation see the Wiki https://github.com/rbrands/robert-brands-com/wiki

## Architecture Diagram

```mermaid
graph TD;
    A[Browser<br>Client] --> B[Web Server<br>Azure Web App]
    B --> C[Application Server<br>ASP.NET Razor Pages]
    C --> E[Authentication Service<br>Auth]
    E --> F[Microsoft Entra ID<br>Identity]
    C --> H[Cosmos DB<br>Database]
    C --> S[Blob Storage<br>Markdown]
    C --> K[Application Insights<br>Monitoring]
    B --> V[Key Vault<br>Linux runtime secrets]
```
