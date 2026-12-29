---
repo: "uriyovsiannikov/opensillicon"
name: "opensillicon"
description: "a small x86_64 operating system built from the ground up."
readmeQualityOk: true
url: "https://github.com/uriyovsiannikov/opensillicon"
homepage: "https://chipset.bond"
language: "C"
languages: ["C"]
languagePcts: [67]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-01T19:55:20Z"
lastCommitAt: "2026-12-29T11:26:02Z"
lastReleaseAt: "2026-11-19T19:13:30Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 54
maintainers: ["uriyovsiannikov"]
openGraphImageUrl: "https://opengraph.githubassets.com/e0dd29e070043ec4fb4b1c9ccfb75b4dee8550d67ad3ff25c52055084330dfd5/uriyovsiannikov/opensillicon"
---

opensillicon is an experimental unix-like operating system with a modular
monolithic kernel and a native userspace.

## architecture

```
hardware - uefi - smp - pci - disk - nic - hda - gpu - usb
    |
    v
+----------------------------------------------------------------+
| kernel                                                         |
| boot/mm/sched / process/ipc / vfs / ctcp / drivers             |
+----------------------------------------------------------------+
    | syscalls - sysctl - /dev
    v
+----------------------------------------------------------------+
| userspace                                                      |
| init/svctl / sh / coreutils / pkg                              |
+----------------------------------------------------------------+
```

## build and run

on a linux x86_64 host, install gcc, gnu binutils, gnu make, py3, qemu-x86 and `xorriso`, then run:

```sh
make
make root      # build the root filesystem
make run-gui   # graphical display
```
