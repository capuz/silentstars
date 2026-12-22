---
repo: "per2jensen/dar-backup-image"
name: "dar-backup-image"
description: "Containerized dar-backup for automated, verifiable backups—and a versioned restore time capsule that preserves the tools needed for recovery years later."
readmeQualityOk: true
url: "https://github.com/per2jensen/dar-backup-image"
language: "Python"
languages: ["Python"]
languagePcts: [78]
topics: ["archive", "backup", "dar", "disaster-recovery", "kubernetes", "long-term-storage", "par2", "docker-image", "time-capsule"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-06-12T15:43:44Z"
lastCommitAt: "2026-12-22T08:53:23Z"
lastReleaseAt: "2026-07-06T14:12:30Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 87
undervaluedScore: 72
maintainers: ["actions-user", "per2jensen", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/250e32afa8a6c94c32c2ee371fed4869a0311e970aaa68a92fec697e77e2d211/per2jensen/dar-backup-image"
---

# dar-backup image — verifiable backups and a long-term restore time capsule

---

**GitHub**: [per2jensen/dar-backup-image](https://github.com/per2jensen/dar-backup-image)

**Docker Hub**: [per2jensen/dar-backup](https://hub.docker.com/r/per2jensen/dar-backup)

---

## dar-backup-image

`dar-backup-image` packages `dar-backup`, `dar`, PAR2, and their runtime dependencies into a versioned, auditable Docker image.

It has **two equally important purposes**:

1. **Run backups and restores today** in a clean, isolated environment without installing `dar`, Python tooling, or PAR2 on the host.
2. **Preserve a known-working restore environment for the future** by saving a versioned image alongside your archives.

The second use is deliberate: the image is a **restore time capsule**. If you need to recover an archive years from now, you can use the packaged toolchain preserved with the backup instead of hunting for compatible packages or reconstructing an old software environment.
