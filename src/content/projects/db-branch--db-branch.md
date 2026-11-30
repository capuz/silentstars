---
repo: "db-branch/db-branch"
name: "db-branch"
description: "Instant MySQL database branches on ZFS clones, clustered across VMs with ProxySQL routing"
readmeQualityOk: true
url: "https://github.com/db-branch/db-branch"
homepage: "https://db-branch.com/"
language: "Go"
languages: ["Go"]
languagePcts: [79]
topics: ["database", "ai-agents", "continuous-integration", "copy-on-write", "database-branching", "developer-tools", "devops", "mcp-server", "mysql", "postgresql"]
stars: 123
forks: 4
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-13T11:10:27Z"
lastCommitAt: "2026-11-30T12:34:36Z"
lastReleaseAt: "2026-11-29T10:05:24Z"
status: "newborn"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 80
undervaluedScore: 29
maintainers: ["MaSuCcHI"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f42687a175f7dbc4c07a8d038932f3590d8fd2eeff5f88ae3745aa7a76682ea/db-branch/db-branch"
fundingLinks: ["GITHUB:https://github.com/MaSuCcHI"]
discussionCount: 1
---

# db-branch

**Instant database branches for MySQL and PostgreSQL, on your own servers.** Create a copy-on-write branch of a large database in seconds, break it, reset it, throw it away.

**Try it in your browser in 10 seconds: <https://demo.db-branch.com/from/readme>** (nothing real is created).

Test a migration, let an AI agent loose, or give every pull request its own copy of the database. db-branch creates a branch with nothing copied. Built on ZFS clones, self-hosted, Apache-2.0.

**Status: 1.0 (GA).** Independent open-source project, built from scratch and following Semantic Versioning from 1.0.

## Try it

1. **In your browser, 0 minutes.** A live console demo runs entirely in the page (nothing real is created): <https://demo.db-branch.com/from/readme>
2. **On a Mac or Windows machine, about 2 minutes.** db-branch needs Linux and ZFS, so run it in an Ubuntu VM with [Multipass](https://multipass.run/). One command makes the VM, installs db-branch, initialises it on a file-backed ZFS pool and loads a small sample base, `shop` (MySQL 8.0), via `db-branch base create-sample` (first-time `admin` logins in the console also launch an interactive guide tour):
