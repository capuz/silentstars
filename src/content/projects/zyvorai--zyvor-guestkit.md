---
repo: "zyvorai/zyvor-guestkit"
name: "zyvor-guestkit"
description: "Pure-Rust VM disk inspection — zero boot, zero agents, instant insight. AI-powered diagnostics explain what’s inside, what’s broken, and what to fix before you boot."
readmeQualityOk: true
url: "https://github.com/zyvorai/zyvor-guestkit"
homepage: "https://zyvorai.github.io/zyvor-guestkit/"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["virtual-machine", "virtualization", "rust", "vm"]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 8
recentReleases: 3
createdAt: "2026-01-22T19:17:58Z"
lastCommitAt: "2026-12-25T10:54:26Z"
lastReleaseAt: "2026-12-24T15:49:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 89
undervaluedScore: 72
maintainers: ["ssahani", "zyvorbot1"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1140059019/9ca7924a-a55c-44e7-ac67-d57e4ddf4b99"
fundingLinks: ["CUSTOM:https://rzp.io/rzp/utwdYh3"]
---

[Quickstart](#quickstart) &nbsp;·&nbsp; [Documentation](https://zyvorai.github.io/zyvor-guestkit/) &nbsp;·&nbsp; [Gallery](https://github.com/zyvorai/zyvor-guestkit/blob/HEAD/docs/gallery.md) &nbsp;·&nbsp; [Wiki](https://github.com/zyvorai/zyvor-guestkit/wiki)

GuestKit reads a VM disk (qcow2, VMDK, VHDX, VHD, VDI or raw) while the guest is off, scores first-boot readiness 0-100, repairs it through a plan you can read, and certifies cutover with a signed Passport. The screenshot shows sample data from the console's mock API.

## Quickstart

Linux x86_64 with `sudo`; root is needed to open a disk. On Debian or Ubuntu:

```bash
sudo apt-get update && sudo apt-get install -y build-essential git curl qemu-utils
curl -sSf https://sh.rustup.rs | sh -s -- -y --profile minimal && . ~/.cargo/env
git clone https://github.com/zyvorai/zyvor-guestkit.git && cd zyvor-guestkit
cargo build --release --bin guestkit

# any Linux disk image will do; this downloads an Ubuntu 24.04 cloud image
curl -fL -o vm.qcow2 https://cloud-images.ubuntu.com/noble/current/noble-server-cloudimg-amd64.img
sudo target/release/guestkit doctor vm.qcow2 --target proxmox --explain
```
