---
repo: "maeshinshin/ichor"
name: "ichor"
description: "Manage Talos Linux clusters from Kubernetes"
readmeQualityOk: true
url: "https://github.com/maeshinshin/ichor"
homepage: "https://ichor.maeshin.dev"
language: "Go"
languages: ["Go"]
languagePcts: [81]
topics: ["cilium", "cluster-management", "go", "kubernetes", "kubernetes-operator", "talos", "talos-linux"]
stars: 5
forks: 0
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-07T14:40:51Z"
lastCommitAt: "2026-12-28T15:57:33Z"
lastReleaseAt: "2026-11-28T18:31:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 60
maintainers: ["maeshinshin", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6bce2bc26fb4c126588e1bef2c446a5cf85e1693642ab8d4ff7defb756b88d41/maeshinshin/ichor"
---

# Ichor

Manage [Talos Linux](https://www.talos.dev/) clusters from Kubernetes. Nodes,
machine configuration, upgrades and etcd backups are Kubernetes resources, which
you work with through a CLI, a web UI or plain `kubectl`.

> **Status: alpha.**

## Quick start

You need one machine booted from a Talos ISO into maintenance mode.

1. Choose the release and your platform:

   ```sh
   VERSION=0.5.0
   OS=linux      # linux or darwin
   ARCH=amd64    # amd64 or arm64
   BASE=https://github.com/maeshinshin/ichor/releases/download/v${VERSION}
   ```

2. Download the CLI and its checksums:

   ```sh
   curl -fsSLO "${BASE}/ichor_${VERSION}_${OS}_${ARCH}.tar.gz"
   curl -fsSLO "${BASE}/ichor_${VERSION}_checksums.txt"
   ```

3. Verify the download (on macOS use `shasum -a 256 -c -`):

   ```sh
   grep " ichor_${VERSION}_${OS}_${ARCH}.tar.gz\$" "ichor_${VERSION}_checksums.txt" | sha256sum -c -
   ```

4. Install it:

   ```sh
   tar -xzf "ichor_${VERSION}_${OS}_${ARCH}.tar.gz" ichor
   mkdir -p ~/.local/bin && install -m 0755 ichor ~/.local/bin/ichor
   ```

   `~/.local/bin` must be on your `PATH`.

5. Turn the machine into the first control plane of a new cluster:
