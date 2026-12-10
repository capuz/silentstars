---
repo: "rustuxdev/Rustux"
name: "Rustux"
description: "A rebuild of the Linux kernel in Rust"
readmeQualityOk: true
url: "https://github.com/rustuxdev/Rustux"
language: "Rust"
languages: ["Rust", "C"]
languagePcts: [54, 39]
stars: 16
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-11-21T17:55:23Z"
lastCommitAt: "2026-12-10T18:41:20Z"
lastReleaseAt: "2026-11-23T19:10:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 42
maintainers: ["devin-ai-integration[bot]", "renebell0"]
openGraphImageUrl: "https://opengraph.githubassets.com/9fd401a736e5e7f80faaf76fe24a583479f91066d6206e5d11e505f35f83b548/rustuxdev/Rustux"
---

# Rustux

      alt="Rustux in 52 seconds — watch on YouTube">

*▶ [Watch Rustux in 52 seconds](https://youtu.be/2G_8bwKKcFk): OVMF
boot footage, the record→port→diff→gate method, real
bash/BusyBox/apt, the self-installing ext2 disk with
`apt install -y nginx` at exit 0, DOOM on `/dev/fb0`, the native NT
`.exe` personality, the Nov 26 driver + IPC shelf, and IPv8 on the
wire.*

An incremental reimplementation of the Linux kernel in Rust, verified against
the original C kernel's recorded behavior — the first kernel to speak
IPv8 on the wire, and already running native Windows `.exe` binaries
alongside Linux ELF with no Wine in sight.

The C kernel source is the reference and stays untouched in a separate tree
(`$LINUX_REF`, default `~/linux-ref`). Each unit is ported one at a time with
[rust-anything](https://github.com/erkamyaman/rust-anything): the original's
behavior is recorded to `cases.jsonl`, the Rust port must match every recorded
case (`diff`) and pass `gate` before it is adopted.
