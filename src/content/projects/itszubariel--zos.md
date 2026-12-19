---
repo: "itszubariel/zOS"
name: "zOS"
description: "A hobbyist x86_64 kernel built in Rust."
readmeQualityOk: true
url: "https://github.com/itszubariel/zOS"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-01T13:52:06Z"
lastCommitAt: "2026-12-19T16:50:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 40
maintainers: ["itszubariel"]
openGraphImageUrl: "https://opengraph.githubassets.com/787fdd776dc520712ccde32ab29d0dcb7555b79f6c581291c8569306b7864d78/itszubariel/zOS"
---

# zOS

A hobby x86_64 operating system written in Rust: its own bootstrap, drivers, filesystem,
window manager and apps, all in a single freestanding kernel (`no_std`, no libc).

- **Desktop:** software-rendered, native-resolution compositor with a KDE-style panel, virtual desktops,
  window snapping, an Alt+Space launcher, and dark/light modes.
- **Apps:** Terminal, Files, Notes, System Monitor, Snake, Paint, About.
- **Storage:** in-memory filesystem that auto-saves to an ATA disk and comes back after a reboot.
- **Input:** PS/2 keyboard and mouse (with scroll wheel).
- **Network:** Intel e1000 driver, DHCP, DNS, TCP and HTTP, HTTPS (TLS 1.3, certificates not verified yet); `curl`, `ping`, `nslookup`.
- **Safety net:** CPU exceptions and Rust panics land on a proper panic screen instead of a triple fault.

## Prerequisites
Rust (`rustup target add x86_64-unknown-none`), NASM, QEMU, binutils (`ld`), GRUB + xorriso.

```bash
# Arch
sudo pacman -S nasm qemu-full grub xorriso
# Debian/Ubuntu
sudo apt install nasm qemu-system-x86 grub-pc-bin xorriso
```
macOS/Windows: use a Linux VM or WSL2.
