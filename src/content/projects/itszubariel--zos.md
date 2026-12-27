---
repo: "itszubariel/zOS"
name: "zOS"
description: "A from-scratch x86_64 OS in Rust: kernel, network stack, window manager, apps and a browser."
readmeQualityOk: true
url: "https://github.com/itszubariel/zOS"
homepage: "https://zosrs.com/"
language: "Rust"
languages: ["Rust"]
languagePcts: [77]
topics: ["kernel", "os", "rust", "window-manager", "from-scratch", "iso"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-06-01T13:52:06Z"
lastCommitAt: "2026-12-27T12:45:06Z"
lastReleaseAt: "2026-12-27T12:45:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 58
maintainers: ["itszubariel"]
openGraphImageUrl: "https://opengraph.githubassets.com/b7442109ff5417f027d4f98f5bab3b8b0423a7f0289a9bbad6133f853b2e75d6/itszubariel/zOS"
---

```
  _____  ____  _____
 |__  / / __ \/ ___/
   / / / / / /\__ \
  / /_/ /_/ /___/ /
 /____/\____//____/
```

No libc, no `std`, no borrowed kernel: it starts at the first instruction GRUB hands over, then brings up its own
memory manager, drivers, filesystem, TCP/IP and TLS stack, a KDE-style desktop, a handful of apps and a tiny web browser,
all in one freestanding kernel image.

> zOS is a one-person project that grew up a bit. It runs happily in QEMU; real hardware is a work in progress.
