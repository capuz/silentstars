---
repo: "robertocarrascoso/OpenRepair"
name: "OpenRepair"
description: "Gestión de taller de reparaciones. Clientes, reparaciones, presupuestos y PDF. Levanta con un comando."
readmeQualityOk: true
url: "https://github.com/robertocarrascoso/OpenRepair"
language: "Python"
languages: ["Python", "HTML", "CSS"]
languagePcts: [37, 35, 25]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-20T11:25:04Z"
lastCommitAt: "2026-12-26T23:39:57Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 55
undervaluedScore: 24
maintainers: ["robertocarrascoso"]
openGraphImageUrl: "https://opengraph.githubassets.com/3ce35f50e2226ecdfbdc04c107b40090a9edabf7d2831b59096dd16d1bda7546/robertocarrascoso/OpenRepair"
---

# OpenRepair

**Open-source, self-hosted repair shop manager.**

Customers, repair status, estimates, history, search, CSV export and PDF receipts in one place.

Flask + MariaDB · starts with one command · MIT

[Live demo](https://open-repair-web.vercel.app/)

## Quick start

The only requirement is [Docker](https://docs.docker.com/get-docker/) with Compose.

```bash
git clone https://github.com/robertocarrascoso/OpenRepair.git
cd OpenRepair
docker compose up -d
```

Open **http://localhost:8000** and sign in with the account created on first startup:

| Email | Password |
|---|---|
| admin@openrepair.com | admin123 |

The database starts empty. Nothing else needs to be configured for a local trial.

> **Warning**
>
> admin123 is the public default password. Change it from the admin panel right after signing in, or set your own credentials in `.env` **before the first startup**:
> ```bash
> ADMIN_EMAIL=you@example.com
> ADMIN_PASSWORD=use-a-strong-password
> ```
> Do this before exposing the app to the internet.
