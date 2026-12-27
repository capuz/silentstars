---
repo: "Division-36/Z-Jail"
name: "Z-Jail"
description: "A lightweight, multi-layer Linux sandbox for untrusted native code: namespaces, pivot_root, NO_NEW_PRIVS, capability dropping, seccomp-BPF whitelist and a BLAKE2b-256 hashed audit trail. Zero external dependencies."
readmeQualityOk: true
url: "https://github.com/Division-36/Z-Jail"
homepage: "https://division-36.github.io/Z-Jail/"
language: "C"
languages: ["C", "Shell"]
languagePcts: [56, 30]
topics: ["audit", "audit-trail", "binary-hardening", "c", "capabilities", "container", "containerization", "defense-in-depth", "forensics", "isolation-levels"]
stars: 75
forks: 12
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-06-02T21:38:08Z"
lastCommitAt: "2026-12-27T10:35:35Z"
lastReleaseAt: "2026-12-21T19:32:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 63
undervaluedScore: 36
maintainers: ["ChillingZierax", "Zierax"]
openGraphImageUrl: "https://opengraph.githubassets.com/0ff8200dcab7970b93dd6a2cf4b66f88d13b23f6ba279e488534cf75ea10e4c3/Division-36/Z-Jail"
---

Multi-layer sandbox for native code execution on Linux.<br/>
    Seven ordered isolation layers — zero external dependencies, ~111 KiB static-PIE binary (musl dist, stripped).

---

```text
┌──────────────────────────────────────────────────────┐
│                    Z-Jail                            │
├──────────────────────────────────────────────────────┤
│  rlimits           (CPU, AS, NOFILE, NPROC caps)     │
│  Namespaces       (mount, pid, net, ipc, uts)        │
│  pivot_root       (chroot on steroids)               │
│  NO_NEW_PRIVS     (no privilege escalation)          │
│  Capabilities     (drop all, lock securebits)        │
│  seccomp-BPF      (whitelist-v1: 30 entries)         │
│  Audit            (JSON logging + BLAKE2b hashing)   │
└──────────────────────────────────────────────────────┘
```

---

## Table of Contents

- [Quick Start](#quick-start)
- [Why Z-Jail](#why-z-jail)
- [Architecture](#architecture)
- [Layers](#layers)
- [Usage](#usage)
- [Build & Install](#build--install)
- [Testing](#testing)
- [Performance](#performance)
- [Threat Model](#threat-model)
- [Documentation](#documentation)
- [Roadmap](#roadmap)
- [License](#license)

---
