---
repo: "meap/runecs"
name: "runecs"
description: "Effortlessly run tasks and manage your services on AWS ECS (Elastic Container Service)."
readmeQualityOk: true
url: "https://github.com/meap/runecs"
homepage: "https://runecs.org"
language: "Go"
languages: ["Go"]
languagePcts: [75]
topics: ["aws", "ecs", "docker", "container", "cli", "ecs-fargate", "ecs-task"]
stars: 21
forks: 1
openIssues: 1
closedIssues: 4
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2021-11-21T17:17:04Z"
lastCommitAt: "2026-12-28T13:54:04Z"
lastReleaseAt: "2025-08-16T09:49:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 82
undervaluedScore: 49
maintainers: ["meap"]
openGraphImageUrl: "https://opengraph.githubassets.com/dfb77bf0e416574a865ea46e06730a9c66d0a2b2c105106ae01410b9e9597ce2/meap/runecs"
---

# run(ECS)

**Manage AWS ECS with simple commands.**

An open-source CLI for managing tasks and services across your ECS clusters.

[runecs.org](https://runecs.org)

```console
$ runecs run "bin/rails db:migrate" -w --service staging/web
== 20261214091200 AddIndexToUsers: migrating ==================
-- add_index(:users, :email, {unique: true})
   -> 0.0124s
== 20261214091200 AddIndexToUsers: migrated (0.0124s) =========
```

## Installation

RunECS is a cross-platform tool available for macOS, Linux, and Windows.

```bash
# Install via Homebrew (macOS/Linux)
brew install meap/runecs/runecs

# Or install with cURL (macOS/Linux)
curl -fsSL https://runecs.org/install.sh | sh

# Or install from source
go install github.com/meap/runecs@latest
```

The cURL script verifies the release checksum and installs the latest version to `~/.local/bin`. Run it again to update. Set `RUNECS_INSTALL_DIR` to install elsewhere:

```bash
curl -fsSL https://runecs.org/install.sh | RUNECS_INSTALL_DIR="$HOME/bin" sh
```

Pre-compiled binaries for all platforms are available on our [releases page](https://github.com/meap/runecs/releases).
