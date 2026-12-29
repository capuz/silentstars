---
repo: "next-moe/nextmoe-infra"
name: "nextmoe-infra"
description: "NextMoe infrastructures, oauth service, image service, moderation service, artifacts service, etc."
originalDescription: "NextMoe infrastructures, oauth service, image service, moderation service, artifacts service, etc."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/next-moe/nextmoe-infra"
homepage: "https://developer.nextmoe.dev"
language: "TypeScript"
languages: ["TypeScript", "Go"]
languagePcts: [55, 38]
topics: ["docker", "docker-compose", "dokploy", "go-fiber", "image-processing", "infra", "moderation", "oauth", "oauth2"]
stars: 21
forks: 3
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 16
recentReleases: 1
createdAt: "2026-03-06T10:31:00Z"
lastCommitAt: "2026-12-29T10:25:51Z"
lastReleaseAt: "2026-10-15T05:48:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 62
maintainers: ["KunMoe"]
openGraphImageUrl: "https://opengraph.githubassets.com/bd28a7060adf7ff0f2032b7c71bd00036b3c2916719f0ad5db8473e103e3932b/next-moe/nextmoe-infra"
---

# nextmoe-infra

> The **hub** of the NextMoe / 鲲 Galgame ecosystem: unified identity (OAuth), image hosting (image service), a cross-media catalog, and it **owns the infrastructure shared across the whole ecosystem**.
>
> Formerly `kun-oauth-admin` → `kun-galgame-infra` (2026-06-01) → `nextmoe-infra` (2026-09-01, GitHub `next-moe/nextmoe-infra`).

## What this is

This repo is the **hub** of the three repos in the 鲲 Galgame ecosystem. It provides, internally and externally:

- **Identity center**: a self-built **OAuth 2.0 authorization server** (authorization code + PKCE), unified login for all sites in the ecosystem, and the user/points (moemoepoint) system.
- **Image hosting (image service)**: image upload, processing (WebP), and distribution.
- **galgame-wiki**: the authoritative source for galgame metadata (VNDB sync, tags, publishers, etc.).
- **Owner of shared infrastructure**: one set of **Postgres (5 databases) / Redis / MinIO (S3) / OpenSearch**. Downstream sites connect by service name rather than each running their own.
