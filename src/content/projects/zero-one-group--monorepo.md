---
repo: "zero-one-group/monorepo"
name: "monorepo"
description: "The Zero One Group approach to Monorepo uses a standardized boilerplate for building new projects, ensuring consistency and scalability."
readmeQualityOk: true
url: "https://github.com/zero-one-group/monorepo"
homepage: "https://oss.zero-one-group.com/monorepo"
language: "TypeScript"
languages: ["TypeScript", "Go"]
languagePcts: [42, 33]
topics: ["golang", "monorepo", "moonrepo", "react", "typescript", "nextjs", "vite", "astro", "docker", "strapi"]
stars: 138
forks: 30
openIssues: 4
closedIssues: 43
watchers: 6
contributors: 21
recentReleases: 0
createdAt: "2024-07-25T10:06:23Z"
lastCommitAt: "2026-12-29T17:05:29Z"
lastReleaseAt: "2026-04-02T03:48:23Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 86
undervaluedScore: 42
maintainers: ["riipandi", "prihuda", "rubiagatra"]
openGraphImageUrl: "https://opengraph.githubassets.com/c686d49ae970cb043afa95acec4e83cc6a2f9f63d7171bb85e61c961b5cc8eb4/zero-one-group/monorepo"
---

# Zero One Group Monorepo

A unified foundation for building modern backend and frontend applications with TypeScript, Go, and Python.
Powered by [Moon](https://titon.dev/moon/docs), this monorepo offers curated templates,
shared UI libraries, and essential developer tools to accelerate development and foster best practices
across teams.

**Motivation:**
We built this monorepo to accelerate development, promote best practices, and simplify collaboration
across teams by providing ready-to-use templates, consistent tooling, and a scalable structure for all
Zero One Group projects.

## Quick Start

1. **Initialize new monorepo project:**
   `pnpm dlx moci init my-project`
2. **Generate the application from template:**
   `moon generate TEMPLATE_NAME`
3. **Configure the apps:**
   copy `.env.example` to `.env` and adjust as needed.
4. **Start development:**
   run all by running command `moon :dev` or `moon '#app:dev'`

## Templates

This monorepo includes a wide range of templates to help you start new projects quickly and consistently.
Templates are available for backend (Go, FastAPI), frontend (Astro, Next.js, React), and infrastructure
(Strapi, shared UI libraries).
