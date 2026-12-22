---
repo: "cubbit/dittofs"
name: "dittofs"
description: "A modular virtual filesystem written entirely in Go"
readmeQualityOk: true
url: "https://github.com/cubbit/dittofs"
homepage: "https://www.dittofs.io"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["filesystem", "nfs", "nfs-server", "smb", "smb-server"]
stars: 60
forks: 21
openIssues: 571
closedIssues: 3137
watchers: 1
contributors: 18
recentReleases: 0
createdAt: "2025-11-04T17:04:38Z"
lastCommitAt: "2026-12-22T08:16:01Z"
lastReleaseAt: "2026-02-12T15:15:24Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 97
undervaluedScore: 56
maintainers: ["didimelli", "marmos91", "viquitorreis"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1089680967/0f8f52ee-026f-40a3-a414-761dc4dd6743"
discussionCount: 1
---

**A modular virtual filesystem written entirely in Go**

NFSv3/v4.0/v4.1/v4.2 and SMB2/3 servers in userspace — no FUSE, no kernel modules — with
one metadata store and an on-disk journal per node, managed through an API.

[Website](https://dittofs.io) • [Quick Start](#quick-start) • [Documentation](#documentation) • [Features](#features) • [Contributing](https://github.com/cubbit/dittofs/blob/HEAD/docs/internals/contributing.md)

---

> ⚠️ **Experimental software, pre-1.0.** Not production ready. No security audit has
> been performed. APIs and on-disk formats may change without notice. Do not use for
> data you cannot afford to lose. See [Security](#security) and [FAQ](https://github.com/cubbit/dittofs/blob/HEAD/docs/guide/faq.md).

> **Note**
>
> **`develop` is the development branch.** It holds v2, the next storage design: it changes
> every day, it is not production ready, and some features of the released versions do not
> work here yet. The released v1 code is at the latest `v0.x` tag: use the
> [latest release](https://github.com/cubbit/dittofs/releases/latest), or check out its tag on
> the [`main`](https://github.com/cubbit/dittofs/tree/main) branch.
