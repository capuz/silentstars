---
repo: "mayuki/Rulidot"
name: "Rulidot"
description: "Run Linux and Dockerless OCI containers natively on .NET Runtime."
readmeQualityOk: true
url: "https://github.com/mayuki/Rulidot"
language: "C#"
languages: ["C#"]
languagePcts: [95]
topics: ["dotnet", "linux", "unkernel", "container", "oci", "aspire", "testcontainers"]
stars: 81
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 3
createdAt: "2026-12-04T16:40:54Z"
lastCommitAt: "2026-12-24T10:48:24Z"
lastReleaseAt: "2026-12-22T00:12:14Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 38
maintainers: ["mayuki"]
openGraphImageUrl: "https://opengraph.githubassets.com/78302ea11884adac7401e0a4da7cf9906907ef718a97f837238177bc4c98a8f6/mayuki/Rulidot"
---

# Rulidot

**Run Linux — and Dockerless OCI containers — natively on .NET.**  
No Docker. No WSL. No native runtime. No hypervisor required. It runs anywhere .NET runs including Windows, macOS, and Linux.

Rulidot compiles the WebAssembly Linux kernel of [unkernel](https://github.com/pithings/unkernel) straight to CIL on CoreCLR and runs AArch64 Linux user space (Alpine, Debian, BusyBox, or OCI container images) through a custom C# CPU engine (`kernel/cpu`) that translates AArch64 instructions directly to x64/ARM64 machine code — or CIL on any other host.

```text
$ rulidot
[    0.000000] Linux version 7.3.8-rulidot-gf23d7e64f8d0 ...
[    0.377477] rulidot-blk: wda: 3 MiB, ro
[    0.752467] erofs (device wda): mounted with root inode @ nid 128.
Welcome to Alpine Linux v3.24 on unkernel (aarch64)
~ ⇒ uname -a
Linux unkernel 7.3.8-rulidot-gf23d7e64f8d0 #f4f23b1ef649 Thu Dec 10 17:13:54 UTC 2026 aarch64 Linux
```
```text
C:\>dnx rulic run -it --rm busybox uname -a
Linux fb9a1de38536 7.3.8-rulidot-0.1.0-ga3e7a9dc4e16 #7ed72b0b7aa0 Mon Dec 14 05:51:58 UTC 2026 aarch64 GNU/Linux
```
