---
repo: "tikoci/quickchr"
name: "quickchr"
description: "`quickchr` - Fastest path to MikroTik RouterOS CHR instance for testing and scripts -– agent ready, human friendly"
readmeQualityOk: true
url: "https://github.com/tikoci/quickchr"
homepage: "https://tikoci.github.io/p/quickchr"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["ai", "automation", "bun", "chr", "claude-ai", "cli", "copilot-enabled", "mikrotik", "routeros", "testing-library"]
stars: 12
forks: 1
openIssues: 52
closedIssues: 167
watchers: 0
contributors: 4
recentReleases: 5
createdAt: "2026-04-20T20:39:49Z"
lastCommitAt: "2026-12-05T19:35:31Z"
lastReleaseAt: "2026-10-28T23:29:33Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 62
maintainers: ["mobileskyfi", "Amm0Bot", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1abdb150726a974bd93554edb1d0dfcde8b36f72d25479303673c82a8fc894e7/tikoci/quickchr"
---

# quickchr

CLI and library to download, launch, and manage MikroTik CHR virtual machines via QEMU.

## Quick Start

### Prerequisites

- [Bun](https://bun.sh) runtime, 1.4.3 or newer
- [QEMU](https://www.qemu.org) with `qemu-system-x86_64` and/or `qemu-system-aarch64`
- `qemu-img` for default qcow2 creation, the setup wizard, disk resize, extra disks, and snapshots
- UEFI firmware (edk2) for arm64 CHR

Install QEMU:

```bash
# macOS
brew install qemu

# Ubuntu/Debian
sudo apt install qemu-system-x86 qemu-system-arm qemu-efi-aarch64 qemu-utils

# Fedora/RHEL
sudo dnf install qemu-kvm qemu-system-aarch64 edk2-aarch64 qemu-img

# Arch
sudo pacman -S qemu-full
```

```powershell
# Windows — install QEMU (qemu-img is included)
winget install SoftwareFreedomConservancy.QEMU

# Install Bun (PowerShell — matches bun.sh official install docs)
powershell -c "irm bun.sh/install.ps1 | iex"
# Alternative: winget install Oven-sh.Bun
```
