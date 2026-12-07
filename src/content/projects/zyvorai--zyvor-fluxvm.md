---
repo: "zyvorai/zyvor-fluxvm"
name: "zyvor-fluxvm"
description: "FluxVM is a Rust VM control plane for Linux and Apple silicon. Use one API and CLI to launch disposable VMs for CI and AI agents, fork them, and set network policies. Run workloads on Firecracker, Cloud Hypervisor, QEMU/KVM, Apple Virtualization.framework, or FluxVM’s own hypervisor."
readmeQualityOk: true
url: "https://github.com/zyvorai/zyvor-fluxvm"
homepage: "https://zyvorai.github.io/zyvor-fluxvm/"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
topics: ["agent", "ebpf", "ebpf-programs", "ebpf-rust", "hypervisor", "kvm", "microvm", "networking", "qemu", "rust"]
stars: 28
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 9
recentReleases: 3
createdAt: "2026-08-15T06:00:04Z"
lastCommitAt: "2026-12-07T10:33:22Z"
lastReleaseAt: "2026-12-07T05:34:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 90
undervaluedScore: 45
maintainers: ["ssahani"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1334833442/c2679cea-ff6b-4946-92ae-049baaead27e"
fundingLinks: ["CUSTOM:https://rzp.io/rzp/utwdYh3"]
---

# FluxVM

**Real VMs with a real API, on Linux and on Apple silicon Macs.**

[What it is](#what-fluxvm-is) · [Requirements](#requirements) · [Linux](#quickstart) · [Mac](#quickstart-on-a-mac) · [Common tasks](#common-tasks) · [Upgrading](#upgrading) · [Docs](#documentation-map) · [Maturity](#maturity-whats-real-today) · [License](#license-and-support)

> **Install status:** Linux has a release, [v0.4.28](https://github.com/zyvorai/zyvor-fluxvm/releases/tag/v0.4.28) (`x86_64`; `aarch64` is experimental): `curl -fsSL https://zyvorai.github.io/zyvor-fluxvm/install.sh | bash -s -- --version 0.4.28`. Keep the `--version`: GitHub's "latest" is [FluxVM for Mac](https://github.com/zyvorai/zyvor-fluxvm/releases/tag/mac-v0.1.1), a separate menu-bar app. There is no prebuilt macOS engine package or Homebrew formula: on a Mac, **build from source** as below.

> **New here?** Follow the step-by-step tutorials: [Linux](https://github.com/zyvorai/zyvor-fluxvm/blob/HEAD/docs/tutorials/linux/README.md) · [Mac](https://github.com/zyvorai/zyvor-fluxvm/blob/HEAD/docs/tutorials/mac/README.md).
