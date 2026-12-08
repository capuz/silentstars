---
repo: "virtkit-dev/virtkit"
name: "virtkit"
description: "Rootless microVM toolkit"
readmeQualityOk: true
url: "https://github.com/virtkit-dev/virtkit"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 16
forks: 4
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2026-07-03T03:59:18Z"
lastCommitAt: "2026-12-08T15:33:56Z"
lastReleaseAt: "2026-07-14T14:22:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 49
maintainers: ["vanackere", "LeGEC"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1287847862/249b7836-69f2-4d95-9790-5025ddad0c3c"
---

# virtkit

virtkit boots OCI images as rootless Linux microVMs and builds Dockerfiles without
Docker. Each guest runs its own kernel; the host side is a single static binary with an
embedded VMM, guest kernel, and agent.

`vk` runs as an ordinary user and needs read/write access to `/dev/kvm`. There is no
host daemon in the local workflow and no requirement for tap devices, bridges, firewall
rules, or `CAP_NET_ADMIN`.

Typical uses are:

- running an OCI image as a disposable development or test machine;
- building Dockerfiles without a Docker daemon, with each `RUN` isolated in a microVM;
- running compose-style service fleets on a private guest network;
- isolating GitLab custom-executor jobs in fresh VMs; and
- producing raw disks, VMDKs, OVAs, and bootable ISOs from Dockerfile-driven builds.

virtkit is Linux- and KVM-specific. Release artifacts are built for x86-64 Linux
(`x86_64-unknown-linux-musl`); this is not a cross-platform Docker Desktop replacement.
