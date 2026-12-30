---
repo: "m0g/banban"
name: "banban"
description: "Self hosted Kanban board tool"
readmeQualityOk: true
url: "https://github.com/m0g/banban"
language: "Svelte"
languages: ["Svelte", "JavaScript"]
languagePcts: [61, 36]
stars: 53
forks: 5
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-03-08T18:17:00Z"
lastCommitAt: "2026-12-30T11:09:46Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 30
maintainers: ["m0g"]
openGraphImageUrl: "https://opengraph.githubassets.com/93e2d43753d44d747103974c70e65040e07a51de22cf7c782147a49ec4930fa0/m0g/banban"
---

# BanBan the Kanban board

## Local development

With [Nix](https://nixos.org) (flakes enabled), `nix develop` opens a shell with the right versions of
Node.js, SQLite and the Prisma engine. Without Nix, install Node.js 24.

```bash
nix develop
cp .env.example .env
npm install
npm run db:deploy   # create or update the database
npm run dev         # add "-- --host" to open it from other devices
```

Before committing: `npm run format`, `npm run lint` and `npm run check`.

## Deploying on Coolify

1. Create a new resource from this Git repository, with the **Dockerfile** build pack.
2. Set **Ports Exposes** to `3000` and choose a domain, with `https://`.
3. In **Persistent Storage**, add a **volume** mounted on `/app/data`. It holds the database and the
   uploads: without it, **everything is lost on each deployment**. Prefer a volume over a bind mount,
   which would have to be writable by the user with uid 1000.
4. Set the environment variables:
