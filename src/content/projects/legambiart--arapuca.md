---
repo: "LeGambiArt/arapuca"
name: "arapuca"
description: "Process sandbox for Linux, macOS, and Windows providing kernel-enforced isolation."
readmeQualityOk: true
url: "https://github.com/LeGambiArt/arapuca"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 22
forks: 8
openIssues: 1
closedIssues: 8
watchers: 2
contributors: 10
recentReleases: 1
createdAt: "2026-04-11T18:32:21Z"
lastCommitAt: "2026-12-26T10:30:51Z"
lastReleaseAt: "2026-10-14T07:29:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 55
maintainers: ["sergio-correia", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/bcc6bca411f9169163939c08f4780934f70afe8078039ca884686e2f3e857898/LeGambiArt/arapuca"
---

# Arapuca

Process sandbox for Linux, macOS, and Windows providing
kernel-enforced isolation. On Linux: Landlock, seccomp BPF, cgroups v2,
and network namespaces. On macOS: Apple's Seatbelt (`sandbox-exec`)
with deny-default profiles. On Windows: AppContainers, Job Objects,
restricted tokens, and process mitigation policies. Available as a Rust
library (with C FFI) and a CLI binary.

Arapuca is designed for running **untrusted code** — even a fully
compromised subprocess is contained by OS-level restrictions that cannot
be bypassed from userspace.
