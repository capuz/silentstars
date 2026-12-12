---
repo: "foxws/pods"
name: "pods"
description: "Self-hosted web UI for Podman Quadlet. Install apps from Git or a catalog and manage your servers or homelab over SSH, from the host itself or your own computer: updates, secrets, volumes, a Caddy proxy for hostnames, and pausing idle workers."
readmeQualityOk: true
url: "https://github.com/foxws/pods"
homepage: "https://foxws.nl/pods"
language: "PHP"
languages: ["PHP", "Vue"]
languagePcts: [66, 23]
topics: ["container-management", "containers", "homelab", "laravel", "podman", "podman-quadlet", "quadlet", "self-hosted", "selfhosted", "systemd"]
stars: 10
forks: 0
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-15T13:47:24Z"
lastCommitAt: "2026-12-12T18:47:21Z"
lastReleaseAt: "2026-11-21T11:08:46Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 56
maintainers: ["francoism90", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/affecab12293d70ac7917fc8f3f843fe98163d239e3bcd59ce4ca3a4ea91cf7e/foxws/pods"
---

# Pods

[Screenshots](https://github.com/foxws/pods/blob/HEAD/docs/screenshots.md) • [Documentation](https://github.com/foxws/pods/blob/HEAD/docs/index.md) • [Install](#install)

A self-hosted web UI for [Podman Quadlet](https://docs.podman.io/en/latest/markdown/podman-systemd.unit.5.html): install applications from a catalog or a Git repository, set them up, and look after them on one or more Podman hosts, over SSH. Pods manages their containers, pods, images, volumes, networks, secrets and journal too. Keep it running on your homelab, stop or remove it on a live server once your applications are set up (they're plain systemd units that don't need it), or run it on your own computer and manage your servers from there.

> **Note**
>
> Upgrades within Pods 1.x keep your data: `pods-update` migrates the database and keeps your setup, and Pods 1.x stays on version 1 of lpod's JSON contract. An install has one owner. Pods exports volumes but doesn't restore them yet. See [Backups](https://github.com/foxws/pods/blob/HEAD/docs/backups.md) to restore an archive on the host.
