---
repo: "velarx-project/velarx"
name: "velarx"
description: "Experimental container engine in Rust built on composefs and fs-verity: a chain of trust from the image signature to every page the kernel reads"
readmeQualityOk: true
url: "https://github.com/velarx-project/velarx"
language: "Rust"
languages: ["Rust", "Lean"]
languagePcts: [71, 20]
topics: ["composefs", "container-engine", "containers", "erofs", "fs-verity", "linux", "oci", "overlayfs", "peer-to-peer", "podman"]
stars: 19
forks: 6
openIssues: 0
closedIssues: 16
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2026-06-05T15:09:34Z"
lastCommitAt: "2026-12-26T20:30:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 50
maintainers: ["giuseppe"]
openGraphImageUrl: "https://opengraph.githubassets.com/8c4ccafd09f7a60e8b58827cb86282313b449ad17a7a18638650b21a412e826c/velarx-project/velarx"
---

# Velarx

Velarx is a Linux container engine written in Rust for managing containers,
pods, images, volumes, and networks, rootful or rootless, with or without a
daemon.

The name comes from Latin *velox* ("swift") and *arx* ("citadel", fortress);
it is pronounced VEL-arks.

Velarx is experimental software and does not keep compatibility between
versions yet. After an upgrade, start from an empty store (`/var/lib/velarx`,
or `~/.local/share/velarx` rootless).

## Why another container engine?

Velarx targets current Linux kernels and uses small, separated Rust binaries.
Image verification, lazy and peer-to-peer pulls, and process confinement are part
of the base architecture while keeping compatibility with existing container
and Kubernetes tooling:
