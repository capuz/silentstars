---
repo: "mekhontsev/shroot"
name: "shroot"
description: "Native ARM64 Linux runtime for Android and Linux, with persistent virtual filesystems and a C management API."
readmeQualityOk: true
url: "https://github.com/mekhontsev/shroot"
language: "C"
languages: ["C"]
languagePcts: [87]
stars: 30
forks: 2
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-11-16T17:46:31Z"
lastCommitAt: "2026-12-27T15:25:31Z"
lastReleaseAt: "2026-12-17T01:05:46Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 45
maintainers: ["mekhontsev", "springkill"]
openGraphImageUrl: "https://opengraph.githubassets.com/15cffa4985056412b3c6e192a2eaec2b45e25e844e5b92e04d2aca07fdbe23ad/mekhontsev/shroot"
---

# Shroot

**Run ARM64 Linux environments on Android and Linux, without root or a VM.**

Install a distribution from an OCI image or rootfs archive, then run its
unmodified binaries on the host kernel. On Android, Shroot runs under an app's
own UID (including Termux) or Android Shell; on ARM64 Linux, it runs as your
normal user. Both need [Linux 5.4 or newer](https://github.com/mekhontsev/shroot/blob/HEAD/kernel-compatibility.md).
Run `shroot --probe` to check the required operations under your current account.
Workloads include systemd, sandboxed Chromium and k3s.

Shroot stands for *Supervisor-Hosted Root*. Here, *root* means the root of the
guest filesystem, not root privileges on the host.

Use the `shroot` CLI for your own environments or the [`libshroot` C API](https://github.com/mekhontsev/shroot/blob/HEAD/embedding.md)
to add Linux to another application. Both manage the same stores; neither
requires Java or an Android service.
