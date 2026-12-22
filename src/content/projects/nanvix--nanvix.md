---
repo: "nanvix/nanvix"
name: "nanvix"
description: "Lightweight Sandbox Powered by a Purpose-Built VM and OS"
readmeQualityOk: true
url: "https://github.com/nanvix/nanvix"
homepage: "https://github.com/nanvix"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
topics: ["operating-system", "rust", "microkernel", "multikernel", "virtual-machine", "virtualization", "vm", "vmm"]
stars: 325
forks: 116
openIssues: 62
closedIssues: 1120
watchers: 6
contributors: 27
recentReleases: 0
createdAt: "2013-07-04T17:27:49Z"
lastCommitAt: "2026-12-22T19:24:22Z"
lastReleaseAt: "2025-09-28T17:05:48Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero"]
healthScore: 99
undervaluedScore: 42
maintainers: ["ppenna", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/769685daeb64cd4a373e1f01ae155a1d11ff7a15b43529fbeefd1d90686b38aa/nanvix/nanvix"
---

# Nanvix

Nanvix is a sandboxing technology for running untrusted applications in a hardware-isolated
environment with minimal overhead.

> **Note**: This repository contains the implementation of the sandbox. If you are looking to use
> Nanvix, refer to [nanvix-python](https://github.com/nanvix/nanvix-python), a Python distribution
> of Nanvix.

## Overview

Nanvix features a **unique co-designed architecture** that combines two key innovations:

- A **purpose-built Micro-VM** that provides hardware-enforced isolation with minimal overhead. This
  Micro-VM is designed to be as lightweight as possible, exposing only a virtual processor and
  memory to the guest and stripping away all device emulation and other features that add latency.
