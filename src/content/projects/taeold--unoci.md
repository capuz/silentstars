---
repo: "taeold/unoci"
name: "unoci"
description: "Container image CDN for unkernel — boot linux/arm64 OCI images directly from a URL"
readmeQualityOk: true
url: "https://github.com/taeold/unoci"
homepage: "https://unoci.dev"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [52, 23]
stars: 23
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-08T17:44:39Z"
lastCommitAt: "2026-12-13T19:23:28Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 11
maintainers: ["taeold"]
openGraphImageUrl: "https://opengraph.githubassets.com/bed7cbea37188aad103796107afe85499c397e783d54479121c6eeb3faf7be2a/taeold/unoci"
---

# unoci

`unoci` converts standard OCI container layers into bootable Linux EROFS disk images that run in a terminal or directly in a browser via [unkernel](https://github.com/pithings/unkernel):

- **`npx @unoci/cli`:** Drop-in Docker CLI with no Docker daemon. Pulls directly from Docker Hub, GHCR, or private registries.
- **`unoci.dev`:** Edge proxy for converting public `linux/arm64` OCI images on demand into bootable `unkernel` distros.

Live browser demo: https://unoci.dev

---

## unoci cli

Run `linux/arm64` containers and `docker-compose.yml` stacks in WebAssembly with no Docker daemon, no root privileges, and no VM install (requires Node 24.20+ or `bunx --bun @unoci/cli` on Bun 1.3+):

```bash
# Single containers & volumes
npx @unoci/cli run -p 6379:6379 redis:7-alpine
npx @unoci/cli run -p 8080:80 -v ./index.html:/usr/share/nginx/html/index.html:ro nginx:alpine
npx @unoci/cli run -p 5432:5432 -e POSTGRES_PASSWORD=postgres -v pgdata:/var/lib/postgresql/data postgres:17-alpine
npx @unoci/cli run --rm -it alpine:3.21 sh
```
