---
repo: "zyvorai/sentra"
name: "sentra"
description: "Sentra — run AI agents on your own infrastructure. Sealed microVM sandboxes, human approvals, audit and evals, on a private cloud you control."
readmeQualityOk: true
url: "https://github.com/zyvorai/sentra"
homepage: "https://zyvorai.github.io/sentra/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [50, 27]
topics: ["infrastructure", "kubernetes-operator", "kvm", "private-cloud", "qemu", "rust", "virtual-machine", "virtualization", "ai-agents", "coding-agents"]
stars: 8
forks: 0
openIssues: 11
closedIssues: 14
watchers: 1
contributors: 5
recentReleases: 5
createdAt: "2026-06-23T09:30:14Z"
lastCommitAt: "2026-12-25T10:56:51Z"
lastReleaseAt: "2026-12-19T22:14:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 91
undervaluedScore: 56
maintainers: ["ssahani", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1277895625/43864c2b-41f9-4097-9fe3-8e4ff1602eb1"
fundingLinks: ["CUSTOM:https://rzp.io/rzp/utwdYh3"]
---

**Sentra** launches coding agents in sealed sandboxes on your own Linux servers, records every step, and applies a change only after a person approves it. Credentials stay on the host. The VMs, networks and storage the agents run on are managed by the same daemon.

## Quickstart

Requires a Linux server with KVM and systemd: Fedora, RHEL, Rocky, AlmaLinux, CentOS, Ubuntu or Debian. `setup.sh` installs the build packages (including `make`, a C/C++ compiler, libclang and the PAM and OpenSSL headers) and Rust. It does **not** upgrade Node.js: the web console needs **Node.js 22 or later**, and where the distribution ships an older one (Ubuntu 24.04 has 18) install it first.
