---
repo: "mayuki/Rulidot"
name: "Rulidot"
description: "Run Linux on .NET - Linux kernel of unkernel (WebAssembly) on .NET (CoreCLR) by compiling it to CIL"
readmeQualityOk: true
url: "https://github.com/mayuki/Rulidot"
language: "C#"
languages: ["C#"]
languagePcts: [96]
topics: ["dotnet", "linux", "unkernel"]
stars: 28
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2026-12-04T16:40:54Z"
lastCommitAt: "2026-12-17T10:22:28Z"
lastReleaseAt: "2026-12-15T19:36:14Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 43
maintainers: ["claude", "mayuki"]
openGraphImageUrl: "https://opengraph.githubassets.com/6fbb34257738e4d523dd861529e5d72e5e731caa46075bacbefd5d7d585fcaca/mayuki/Rulidot"
---

# Rulidot

**Run Linux — and Dockerless OCI containers — natively on .NET.**  
No Docker. No WSL. No native runtime. No hypervisor required.

Rulidot compiles the WebAssembly Linux kernel of [unkernel](https://github.com/pithings/unkernel) straight to CIL on CoreCLR and runs AArch64 Linux user space (Alpine, Debian, BusyBox, or OCI container images) through a custom C# CPU engine (`kernel/cpu`) that translates AArch64 instructions directly to x64/ARM64 machine code — or CIL on any other host.

```text
$ rulidot
[    0.000000] Linux version 7.3.8-rulidot-gf23d7e64f8d0 ...
[    0.377477] kwblk: wda: 3 MiB, ro
[    0.752467] erofs (device wda): mounted with root inode @ nid 128.
Welcome to Alpine Linux v3.24 on unkernel (aarch64)
~ ⇒ uname -a
Linux unkernel 7.3.8-rulidot-gf23d7e64f8d0 #f4f23b1ef649 Thu Dec 10 17:13:54 UTC 2026 aarch64 Linux
```
