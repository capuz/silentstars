---
repo: "JDIZM/supabase-express-api"
name: "supabase-express-api"
description: "A starter template for a backend API with Node, Express, TypeScript, Drizzle, PotsgreSQL. Authentication with Supabase with role based permissions. Deployment via DigitalOcean docker registry."
readmeQualityOk: true
url: "https://github.com/JDIZM/supabase-express-api"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["api", "drizzle", "drizzle-orm", "esm", "express", "node", "supabase", "template", "typescript", "docker"]
stars: 26
forks: 4
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 5
createdAt: "2024-01-02T07:42:06Z"
lastCommitAt: "2026-12-27T15:42:41Z"
lastReleaseAt: "2026-12-24T06:14:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 65
undervaluedScore: 53
maintainers: ["JDIZM", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6087d4984f0ac0f8fefa8a42b75d7f503bf2c734d452bcd3cedf3e6282ce9518/JDIZM/supabase-express-api"
---

# Supabase Express API

A template for a multi-tenant API: one app that serves many separate workspaces. It uses Node.js, Express and TypeScript. Supabase signs people in, and the data is in Postgres through [Drizzle ORM](https://orm.drizzle.team/).

This template began as the workspace API for a CRM. You can use it without the CRM.

This project is independent. It is not affiliated with Supabase.

For a short tour, see the slide deck: [PDF](https://github.com/JDIZM/supabase-express-api/blob/HEAD/docs/deck/supabase-express-api.pdf), or [HTML](https://github.com/JDIZM/supabase-express-api/blob/HEAD/docs/deck/supabase-express-api.html) to open on your machine.

What you get:

- Sign-up, login and token refresh with Supabase
- Workspaces with `admin` and `user` roles, and a SuperAdmin level above them
- Invitations: a person joins a workspace only when they accept one
- An audit log of admin, workspace and member changes
- Rate limits for each client address
- OpenAPI docs in the browser at `/docs` (not in production)
- Tests that run the real app on a real Postgres
