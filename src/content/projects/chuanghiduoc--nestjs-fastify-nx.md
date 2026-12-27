---
repo: "chuanghiduoc/nestjs-fastify-nx"
name: "nestjs-fastify-nx"
description: "NestJS boilerplate for multi-tenant SaaS: organizations, roles, API keys, audit log and tenant isolation with PostgreSQL row-level security. NestJS 12, Fastify, Prisma 8, Better Auth, BullMQ, GraphQL, Socket.IO, Nx."
readmeQualityOk: true
url: "https://github.com/chuanghiduoc/nestjs-fastify-nx"
homepage: "https://github.com/chuanghiduoc/nestjs-fastify-nx"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["better-auth", "boilerplate", "bullmq", "cqrs", "ddd", "docker", "event-driven", "fastify", "graphql", "mercurius"]
stars: 14
forks: 5
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 4
recentReleases: 1
createdAt: "2026-04-30T19:55:49Z"
lastCommitAt: "2026-12-27T15:29:22Z"
lastReleaseAt: "2026-12-22T09:41:08Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 64
maintainers: ["chuanghiduoc", "dependabot[bot]", "koding88"]
openGraphImageUrl: "https://opengraph.githubassets.com/75a2544b1eba0ba1a58670094395222e227700152321b1b874da4d8547911f4a/chuanghiduoc/nestjs-fastify-nx"
discussionCount: 1
---

NestJS 12, Fastify, Prisma 8, PostgreSQL 19, Redis, BullMQ and Better Auth, in one Nx monorepo.

## Quick start

You need only Docker. On Windows, run the scripts in Git Bash or WSL.

```bash
git clone https://github.com/chuanghiduoc/nestjs-fastify-nx.git && cd nestjs-fastify-nx
./scripts/gen-env.sh
./scripts/build-dev.sh --lite
```

The API reference is at <http://localhost:3000/docs>. The stack uses about 1 GB of RAM when idle. `--lite` runs one Redis and keeps files on disk. Without it, you get two Redis and an S3 server, as in production.

### Try it

Sign up. The account gets its own organization:

```bash
curl -c cookies.txt http://localhost:3000/api/auth/sign-up/email \
  -H 'content-type: application/json' \
  -d '{"name":"Ada","email":"ada@example.com","password":"correct-horse-battery"}'

curl -b cookies.txt http://localhost:3000/api/v1/organizations/current
```

Create a role for the organization, wait a few seconds, then read the audit log:
