---
repo: "ifdotpy/layr"
name: "layr"
description: "The Copy-on-Write State Engine — unified CAS for code, stacked E2EE/Git layers, build caches, PGDATA, OCI images & parallel AI agents."
readmeQualityOk: true
url: "https://github.com/ifdotpy/layr"
homepage: "https://cloud.layr.ws"
language: "Rust"
languages: ["Rust"]
languagePcts: [80]
topics: ["ai-agents", "build-cache", "copy-on-write", "erofs", "fskit", "fuse", "git", "mcp", "oci", "p2p"]
stars: 6
forks: 0
openIssues: 30
closedIssues: 17
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-09T21:07:33Z"
lastCommitAt: "2026-12-08T13:46:51Z"
lastReleaseAt: "2026-10-31T09:32:06Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 56
maintainers: ["ifdotpy"]
openGraphImageUrl: "https://opengraph.githubassets.com/c3c3a99f79527ea8f77f25d941f6daad39c54833350e2fd2cbf8cdfaf60a377b/ifdotpy/layr"
---

One content-addressed store for source code, stacked access layers, build caches, live databases, container images, and AI agent fleets — bit-for-bit compatible with Git and OCI.

---

## The Thesis

Modern software engineering runs on six disconnected storage systems:

- **Git** tracks source files, one checkout at a time.
- **`actions/cache` / `sccache`** shuffle multi-gigabyte build artifacts over tarballs and object stores.
- **Docker / BuildKit** pack and unpack rootfs layers.
- **Submodules & ad-hoc scripts** fight to keep internal or secret folders out of public repositories.
- **Database snapshots** live in a separate lifecycle from code branches.
- **Parallel AI agents** collide on a single working tree with no guardrails or instant rollback.

Because every layer uses a different storage model, every handoff copies gigabytes, invalidates incremental `mtime`s, loses state when CI crashes, or risks leaking private code.
