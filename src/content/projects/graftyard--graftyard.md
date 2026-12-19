---
repo: "Graftyard/graftyard"
name: "graftyard"
description: "Claude, rebuild GitHub. Make no mistakes. Oh, and do it in Rust."
readmeQualityOk: true
url: "https://github.com/Graftyard/graftyard"
homepage: "https://graftyard.com"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [39, 28]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-27T03:58:30Z"
lastCommitAt: "2026-12-19T09:25:30Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 50
maintainers: ["benkraus"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1435221975/a1d4126c-7a1c-4357-a863-6184e2fb4d24"
---

Graftyard is a git host that unmodified GitHub clients (`git`, `gh`, Actions runners, Terraform, Octokit, and AI coding agents) treat as GitHub Enterprise Server (GHES) 3.22. It runs only on Cloudflare products.

- **Uptime first.** Every repository is a Raft group of three SQLite-backed Durable Objects on three sites in three regions.
- **No lost pushes.** A push is acknowledged only after two sites in two regions hold it.
- **One artifact, three modes.** Managed, bring-your-own-cloud (BYOC), and self-hosted.
- **Built for agents.** Agents use Graftyard as ordinary GHES clients. An agent layer adds leases, an activity feed, a task API, and host-enforced agent rules, without changing what other clients see.

## Status

Graftyard is under active development and is not ready for production use.
