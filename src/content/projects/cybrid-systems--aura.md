---
repo: "cybrid-systems/aura"
name: "aura"
description: "AI-native Lisp with auto-mutating ASTs and incremental compilation — enabling autonomous code generation, editing, and evolution."
readmeQualityOk: true
url: "https://github.com/cybrid-systems/aura"
language: "C++"
languages: ["C++"]
languagePcts: [81]
stars: 6
forks: 2
openIssues: 82
closedIssues: 5643
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-01-01T14:32:42Z"
lastCommitAt: "2026-12-14T10:03:49Z"
lastReleaseAt: "2026-11-16T07:13:38Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 87
maintainers: ["mutouyuguo", "cursoragent", "cursor[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ef10d69c0b4f23bb2f057c7945684e471c876dc7f43a0fe20f2d180948292315/cybrid-systems/aura"
---

# Aura

AI-native Lisp — 代码自己进化: running code proposes new source, `evo:trial` keeps or rolls it back, no restart.

Live showcase: [Lumen Run](https://github.com/cybrid-systems/aura-runner).

## Install

Linux, x86_64 or arm64. The API is not stable. This installs the rolling nightly built from `main`.

```sh
curl -fsSL https://raw.githubusercontent.com/cybrid-systems/aura/main/install.sh | sh
```

Put `~/.local/bin` on `PATH`. To reproduce a run, pin `ghcr.io/cybrid-systems/aura:<sha9>` or the image digest.

```sh
docker run --rm -v "$PWD:/w" -w /w ghcr.io/cybrid-systems/aura:nightly main.aura
```

Supported hosts: Ubuntu 24.04, Debian 12, Rocky Linux 9, and openEuler 24.03 LTS SP4, each on x86_64 and arm64. macOS, Windows, and other Linux distributions are not supported.

## Quick start

```sh
aura demo
```

Offline, no model: four fixed candidates. Each step prints KEEP or ROLLBACK and the live source. It ends with `(guess) => 42`.

The same program as a project:

```sh
aura new evolve demo
cd demo
aura run
aura test
```

`aura demo agent` is the two-role version (a proposer and a checker). `aura new` also scaffolds `app`, `evolve-moo`, and `agent`.
