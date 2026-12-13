---
repo: "chalkos-dev/chalkos"
name: "chalkos"
description: "API-driven, immutable Linux distributions from NixOS modules"
readmeQualityOk: true
url: "https://github.com/chalkos-dev/chalkos"
homepage: "https://chalkos.dev"
language: "Go"
languages: ["Go"]
languagePcts: [91]
stars: 28
forks: 2
openIssues: 62
closedIssues: 81
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-10-06T06:38:44Z"
lastCommitAt: "2026-12-13T18:16:43Z"
lastReleaseAt: "2026-11-22T07:39:25Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 46
maintainers: ["trevex", "chalkos-releaser[bot]", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1e00270cb0723b054c310dc2c78b5b1f7a4a6cfded6aa8100c7385495997ff16/chalkos-dev/chalkos"
---

# chalkos

chalkos builds API-driven, immutable Linux distributions from NixOS modules. Nodes boot a
read-only image, have no logins and no shell, and are managed through an API over mutual TLS. A
Nix flake lists the images; each image carries the schemas of the config it accepts, so chalkctl
checks a node's YAML against the exact image the node runs before it sends anything. Nodes keep
their state on encrypted partitions sealed to the TPM, upgrade between A/B slots, and fall back to
the image before when a new one does not boot healthy.

chalkos is before 1.0; its options, commands and node API still change between releases.

Documentation: https://chalkos.dev/

## Try it

On an x86-64 Linux machine with Nix, flakes and `/dev/kvm`, the
[quick start](https://chalkos.dev/get-started/quick-start/) builds an image from a flake of your
own and installs it on a QEMU virtual machine with chalklab. With its `flake.nix`, cluster files
and lab file in a git repository, three commands run the node:
