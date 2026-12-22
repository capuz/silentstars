---
repo: "credfeto/credfeto-photos"
name: "credfeto-photos"
description: "Photos Docker"
readmeQualityOk: true
url: "https://github.com/credfeto/credfeto-photos"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [52, 48]
stars: 5
forks: 1
openIssues: 0
closedIssues: 12
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2025-03-23T17:44:16Z"
lastCommitAt: "2026-12-22T12:57:41Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 100
undervaluedScore: 82
maintainers: ["credfeto"]
openGraphImageUrl: "https://opengraph.githubassets.com/8ae5452929c6084a75961445ca2f4f36d9d9779c3d20fca686257a4dfe6beac0/credfeto/credfeto-photos"
fundingLinks: ["GITHUB:https://github.com/credfeto", "BUY_ME_A_COFFEE:https://buymeacoffee.com/mark.ridgwell"]
---

# credfeto-photos

Immich Docker Compose config

## Immich version

- Immich: both Immich images use `${IMMICH_VERSION:-release}`, so `IMMICH_VERSION` in the host's `.env` chooses the major version, and Watchtower only takes releases of that major version. The mobile apps must be v3 or newer to talk to a v4 server. The expected value in `.env`:

  ```sh
  # Immich major version for both Immich images
  IMMICH_VERSION=v4
  ```

- Database: PostgreSQL 19, as `ghcr.io/immich-app/postgres:19-vectorchord1.5.0` pinned by digest. The cluster lives in `/data/photos/db/19`: the `immich-database-data` volume is mounted on `/var/lib/postgresql` and `PGDATA` is set to `/var/lib/postgresql/19` (not the image default `/var/lib/postgresql/19/docker`, which would start an empty cluster). `/data/photos/db/14.bak` is the archived Postgres 14 cluster. For a future major Postgres version, run that version's `-upgrade` image once to convert the cluster, then switch to the plain tag with `PGDATA` moved to the new version's directory (check it with `show data_directory` before switching). Take a fresh `pg_dumpall` before changing the database image.
