---
repo: "luka-loehr/atlas"
name: "atlas"
description: "Self-hosted photo library and drive for one home server: Rust backend, every face, pet and text in your photos found on your own GPU, search that understands \"alex and rex at the beach 2027\", native iPhone and Mac app."
readmeQualityOk: true
url: "https://github.com/luka-loehr/atlas"
homepage: "https://atlas.lukaloehr.com"
language: "Rust"
languages: ["Rust", "Swift"]
languagePcts: [55, 31]
topics: ["homelab", "ios", "pgvector", "photo-management", "postgres", "rust", "self-hosted", "semantic-search", "swiftui", "tailscale"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 9
createdAt: "2026-07-29T08:33:12Z"
lastCommitAt: "2026-12-29T11:28:15Z"
lastReleaseAt: "2026-10-19T19:45:34Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 56
maintainers: ["atlas-automation", "luka-loehr"]
openGraphImageUrl: "https://opengraph.githubassets.com/90956dc89d3012969496b823d1ed8d71b30444a895a8d4893f0e14ec580efbfb/luka-loehr/atlas"
---

# Atlas — Self-Hosted Photo Library, S3 Object Store & Personal Drive

**Atlas** is an open-source, self-hosted photo library, AWS S3-compatible object store, and personal drive built in Rust for a single home server — paired with one native SwiftUI app for iPhone, iPad, and Mac, a standalone Rust CLI, and local GPU semantic search.

- **Docs & AI Agent Setup**: [atlas.lukaloehr.com/docs](https://atlas.lukaloehr.com/docs) · [`llms.txt`](https://atlas.lukaloehr.com/docs/llms.txt) · [`openapi.json`](https://github.com/luka-loehr/atlas/blob/HEAD/openapi/openapi.json)
- **Zero-cloud default**: runs on your own hardware over Tailscale; optional Cloudflare Worker share links have [daily upload limits](https://github.com/luka-loehr/atlas/blob/HEAD/share/README.md#usage-limits).

---

## Why Atlas?

Most homelabs end up stitching together three separate stacks (a photo server, an object store, and a file drive) with web wrappers on iOS and macOS. Atlas unifies them into one fast Rust binary, one Postgres 17 + `pgvector` database, and one native Apple app.
