---
repo: "guitarrapc/cs-linux"
name: "cs-linux"
description: "A Linux machine inside a .NET process: a real Linux kernel translated to C# that runs Linux programs and OCI container images, with no daemon, root, hypervisor"
readmeQualityOk: true
url: "https://github.com/guitarrapc/cs-linux"
language: "C#"
languages: ["C#"]
languagePcts: [80]
stars: 103
forks: 1
openIssues: 11
closedIssues: 21
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-13T11:09:49Z"
lastCommitAt: "2026-12-22T08:58:35Z"
lastReleaseAt: "2026-12-20T21:02:48Z"
status: "newborn"
tags: ["release_machine", "under_pressure"]
healthScore: 93
undervaluedScore: 33
maintainers: ["guitarrapc", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/c7aee1408532d81e36e5097d658ddf2eade6318e6dde985a99d89e3982af6f8d/guitarrapc/cs-linux"
---

# cs-linux

A Linux machine inside a .NET process: a real Linux kernel, translated
to C#, that boots on memory of its own and reaches nothing of the host
but what its `MachineConfig` gives it. No daemon, no root, no
hypervisor, no native library.

The kernel is [unkernel](https://github.com/pithings/unkernel)'s (Linux
with an emulated 64-bit ARM processor, as WebAssembly), translated to C#
by [wasm2cs](https://github.com/guitarrapc/wasm2cs) and kept in
[linuxwasm2cs](https://github.com/guitarrapc/linuxwasm2cs). Programs of
the guest are ordinary Linux programs for arm64. cs-linux is the .NET
counterpart of [go-linux](https://github.com/goccy/go-linux), and its
command is `cslinux`, after go-linux's `golinux`.
