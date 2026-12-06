---
repo: "saiedislamshuvo/honocube"
name: "honocube"
description: "Lightweight, type-safe resource framework for Hono and Drizzle"
readmeQualityOk: true
url: "https://github.com/saiedislamshuvo/honocube"
homepage: "https://honocube.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["api", "api-generator", "hono", "honojs"]
stars: 10
forks: 0
openIssues: 1
closedIssues: 144
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-06-09T03:44:07Z"
lastCommitAt: "2026-12-06T12:22:22Z"
lastReleaseAt: "2026-10-28T16:14:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 56
maintainers: ["saiedislamshuvo"]
openGraphImageUrl: "https://opengraph.githubassets.com/8d927b9558a4c270acb22015ae84c55693c3d5ec6cef5eab23cc562cd9071f5b/saiedislamshuvo/honocube"
---

# Honocube Monorepo

Honocube is an enterprise-grade, lightweight, type-safe resource framework built on top of [Hono](https://hono.dev/) and [Drizzle ORM](https://orm.drizzle.team/).

## Project Structure

This monorepo is managed by [Turborepo](https://turbo.build/) and [Yarn Workspaces](https://yarnpkg.com/features/workspaces).

### Apps

- **`apps/docs`**: The comprehensive documentation site built with [Docusaurus](https://docusaurus.io/).

### Packages

- **`packages/api`**: The server framework (`@honocube/api`) — resources, CRUD, query/search, and the kernel ports.
- **`packages/core`**: `@honocube/core` — headless data layer, state machines, and theme contracts for the admin.
- **`packages/app`**: `@honocube/app` — turnkey enterprise admin/workspace UI built on core + ui.
- **`packages/ui`**: `@honocube/ui` — shadcn/ui presentation primitives.
- **`packages/eslint-config`**: Shared ESLint configurations.
- **`packages/typescript-config`**: Shared TypeScript configurations.
