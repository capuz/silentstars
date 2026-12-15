---
repo: "PratikDev/pgsketch"
name: "pgsketch"
description: "PostgreSQL visual tool"
readmeQualityOk: true
url: "https://github.com/PratikDev/pgsketch"
homepage: "https://pgsketch.pages.dev/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["database", "database-schema", "database-tools", "postgres", "postgres-database", "postgresql", "postgresql-database", "postgress", "postgressql", "schema"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-10-23T15:20:27Z"
lastCommitAt: "2026-12-15T09:53:47Z"
lastReleaseAt: "2026-11-06T16:39:30Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 57
maintainers: ["PratikDev", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/423f6053d65d8f53e475518c97164c939eea2289ce4076c411b11e5c0c0aa112/PratikDev/pgsketch"
---

# PGSketch

PGSketch is a desktop app for Linux and Windows for changing a Postgres schema on a diagram. You connect to a database, edit its tables on a canvas, and PGSketch writes the migration SQL for what you changed. **It never applies anything to your database.** You read the SQL, check it with a dry run if you like, and run it yourself.

## Install

**Linux** (Ubuntu, Debian and other x86_64 systems with apt):

```bash
curl -fsSL https://pgsketch.pages.dev/install.sh | sh
```

**Windows** 10 and 11, x64, in PowerShell:

```powershell
irm https://pgsketch.pages.dev/install.ps1 | iex
```

**Try it without installing** (Node.js 20 or later):

```sh
npx pgsketch@latest
```

Each release also has a `.deb`, a Windows `_setup.exe`, a portable Windows `.exe` and a Linux AppImage on the [releases page](https://github.com/PratikDev/pgsketch/releases), each with its SHA-256. Manual steps, uninstalling and where PGSketch keeps its files are in [docs/install.md](https://github.com/PratikDev/pgsketch/blob/HEAD/docs/install.md).

Postgres 14 to 18 are supported and tested.
