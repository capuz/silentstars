---
repo: "PsyDianOS/PsyDian_OS"
name: "PsyDian_OS"
description: "PsyDian: an AI-assisted operating system in Rust. The kernel turns failures into structured diagnostics; a host-side AI Bridge explains them and suggests safe, policy-checked commands."
readmeQualityOk: true
url: "https://github.com/PsyDianOS/PsyDian_OS"
homepage: "https://psydianos.github.io/PsyDian_OS/"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
topics: ["ai", "kernel", "llm", "no-std", "operating-system", "osdev", "qemu", "rust", "x86-64"]
stars: 7
forks: 2
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 3
recentReleases: 0
createdAt: "2026-09-07T11:43:30Z"
lastCommitAt: "2026-11-30T15:16:32Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 50
maintainers: ["Itx-Psycho0", "obsidiannnn"]
openGraphImageUrl: "https://opengraph.githubassets.com/ff9ae1d4c93a403e4a05992b1fb7aac2738aa6a78632edb5e6fd44f91cc70f03/PsyDianOS/PsyDian_OS"
---

# PsyDian

**An AI-assisted operating-system prototype written in Rust for x86_64.**

Website: **[psydianos.github.io/PsyDian_OS](https://psydianos.github.io/PsyDian_OS/)**

PsyDian is a small bare-metal kernel that boots in QEMU, gives you an interactive shell, and turns kernel failures into structured diagnostic records. A host-side AI Bridge reads those records over the serial port and asks an external AI service to explain them. The AI layer never runs inside the kernel and never executes commands on its own.

```text
User -> PsyDian shell -> kernel -> diagnostic record -> serial channel -> AI Bridge -> AI service
```

## Quick start (one command)

On Linux, macOS or Windows (inside WSL), open a terminal and run:

```bash
curl -fsSL https://raw.githubusercontent.com/PsyDianOS/PsyDian_OS/main/scripts/install.sh | bash
```

This installs everything PsyDian needs (QEMU, Rust, git, Python), downloads and builds PsyDian into `~/PsyDian_OS`, adds a `psydian` command and runs a short self-test. The first run takes a few minutes. Running it again updates an existing install.

Then:
