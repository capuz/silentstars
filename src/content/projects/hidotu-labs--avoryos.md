---
repo: "Hidotu-Labs/AvoryOS"
name: "AvoryOS"
description: "64 bit Open source Operating System that is compatible with linux ABI https://discord.gg/2kdRMbjTfu"
readmeQualityOk: true
url: "https://github.com/Hidotu-Labs/AvoryOS"
homepage: "https://avoryos.vercel.app/"
language: "C"
languages: ["C"]
languagePcts: [91]
topics: ["osdev", "osdev-project", "osdev-projects"]
stars: 120
forks: 12
openIssues: 0
closedIssues: 3
watchers: 5
contributors: 7
recentReleases: 1
createdAt: "2025-12-16T15:31:28Z"
lastCommitAt: "2026-12-13T18:14:37Z"
lastReleaseAt: "2026-12-10T20:31:23Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 47
maintainers: ["Offihito", "ardaegepolat", "yoraudev"]
openGraphImageUrl: "https://opengraph.githubassets.com/28b1adefdf9f26b315d19faecf53b3b41e6a3272aea71f7dda2e79ed831601ff/Hidotu-Labs/AvoryOS"
discussionCount: 0
---

# AvoryOS

**An experimental operating system for x86_64 PCs.** AvoryOS combines a
monolithic kernel, a glibc-based userland, selected Linux-compatible
interfaces, and a graphical desktop. An early AArch64 port is available for
QEMU.

> **Note**
>
> AvoryOS is a work in progress. Linux compatibility is partial, and driver
> support varies by device. For the most predictable desktop demo, use the
> default QEMU VirtIO-GPU profile.

## Highlights

- **Kernel:** x86_64 virtual memory, SMP scheduling, processes, syscalls, VFS,
  and networking.
- **Drivers:** native storage, USB, and VirtIO-GPU paths, plus selected Linux
  drivers integrated through LinuxKPI.
- **Userland:** an Arch-package-based root filesystem with glibc, command-line
  tools, services, and a TTY installer.
- **Desktop:** image profiles offer different Xorg and Wayland sessions,
  including Plasma, XFCE, IceWM, Cinnamon, and Weston components.
- **AArch64:** an experimental QEMU port covering early boot, SMP, ELF loading,
  storage, and networking probes. It is a separate development path, not the
  standard desktop image.
