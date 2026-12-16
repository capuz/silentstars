---
repo: "permitio/permit-prisma"
name: "permit-prisma"
description: "Fine-Grained Authorization Client Extension for Prisma ORM"
readmeQualityOk: true
url: "https://github.com/permitio/permit-prisma"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 5
forks: 1
openIssues: 0
closedIssues: 1
watchers: 4
contributors: 5
recentReleases: 0
createdAt: "2025-03-27T21:03:08Z"
lastCommitAt: "2026-12-16T00:05:36Z"
lastReleaseAt: "2025-05-11T08:50:18Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 46
maintainers: ["zeevmoney", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c23f85fcc64c9efc6259822c72ed7e5b104c8f4db62ceb2de98a5d33d0425e58/permitio/permit-prisma"
---

# Fine-Grained Authorization for Prisma ORM

Permit Prisma (`@permitio/permit-prisma`) is a Prisma Client extension that integrates Permit.io's fine-grained access control into your database queries. It enables role-based, attribute-based, and relationship-based access checks (RBAC, ABAC, ReBAC) directly through the Prisma Client, securing your application at the data layer. By using this extension, you ensure that every database operation is authorized according to central policies defined in Permit.io.

The extension implements three key capabilities:

- **Direct permission checks**: Check if users are authorized to perform specific actions on resources before executing database operations
- **Permission filtering**: Automatically restrict database queries so users only see data they're authorized to access
- **Resource synchronization**: Keep your Permit.io policy engine in sync with your database by automatically ingesting resource instances and their relationships
