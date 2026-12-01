---
repo: "pursae/pursae"
name: "pursae"
description: "1:1 WordPress clone, rewritten in Go."
readmeQualityOk: true
url: "https://github.com/pursae/pursae"
homepage: "https://pursae.com"
language: "Go"
languages: ["Go"]
languagePcts: [64]
topics: ["cms", "go", "golang", "wordpress"]
stars: 118
forks: 10
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-10-31T19:08:45Z"
lastCommitAt: "2026-12-01T21:46:43Z"
lastReleaseAt: "2026-11-10T06:12:55Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 100
undervaluedScore: 39
maintainers: ["boracomet", "ersinkoc", "TalhaAksoy"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e0953bc619cee396020468dc809cfb161a7e067a2ec23ec558a4f26c5a0c79c/pursae/pursae"
---

The admin you already know, on one binary and PostgreSQL, with 18 plugins built in and no PHP anywhere.</p>

## Quick start

You need Docker (with Compose v2), git and make.

**On a server** (production build, updates from hub.pursae.com, behind your TLS proxy):

```sh
git clone https://github.com/pursae/pursae.git && cd pursae
cp .env.example .env                  # set PURSAE_DB_PASSWORD, PURSAE_SITE_URL (https://…), SMTP
docker compose up -d --build          # → 127.0.0.1:8088; point Caddy or nginx at it
```

The installer is locked with a setup token: open the install link the server prints on its first start
(`docker compose logs pursae`, a line like `https://example.com/wp-admin/install?token=…`), or set your own
`PURSAE_SETUP_TOKEN` in `.env`. Lost the link? `docker compose exec pursae pursae setup-token` prints a new one.
Updates arrive in **Dashboard › Updates** (one click); data lives in Docker volumes. Every setting is listed
in [`.env.example`](https://github.com/pursae/pursae/blob/HEAD/.env.example).

**On your machine** (development build to try it out; it does not talk to hub.pursae.com):

```sh
make docker-up                        # → http://localhost:8088
```
