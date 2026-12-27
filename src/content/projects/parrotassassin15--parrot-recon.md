---
repo: "parrotassassin15/parrot-recon"
name: "parrot-recon"
description: "Bug Bounty Recon Automation"
readmeQualityOk: true
url: "https://github.com/parrotassassin15/parrot-recon"
language: "Perl"
languages: ["Perl", "Python"]
languagePcts: [46, 41]
topics: ["bugbounty", "bug-bounty", "hacking", "hacking-tools", "toolkit"]
stars: 17
forks: 3
openIssues: 0
closedIssues: 5
watchers: 2
contributors: 3
recentReleases: 3
createdAt: "2021-10-05T10:00:00Z"
lastCommitAt: "2026-12-27T12:44:08Z"
lastReleaseAt: "2026-12-27T12:47:00Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 72
undervaluedScore: 53
maintainers: ["parrotassassin15"]
openGraphImageUrl: "https://opengraph.githubassets.com/71cbc9a288cfc24c691257bc626df71b5165fd3803809b234a0a7bd97c3e7853/parrotassassin15/parrot-recon"
---

> **Warning**
>
> **Authorized Testing Only.** Parrot Recon is intentionally loud and designed for bug bounty programs and authorized attack-surface assessments—not stealthy red-team engagements. Only run it against targets where you have explicit permission.

---

## Table of Contents

- [Quickstart](#quickstart)
- [Pipeline Architecture](#pipeline-architecture)
- [Scan Modes & Tool Matrix](#scan-modes--tool-matrix)
- [Install](#install)
- [Command-Line Flags](#command-line-flags)
- [Environment Variables](#environment-variables)
- [Results Dashboard & WebDAV](#results-dashboard--webdav)
- [Roadmap & Next Phases](#roadmap--next-phases)
- [Contributing](#contributing)

---

## Quickstart

```bash
git clone https://github.com/parrotassassin15/parrot-recon.git && cd parrot-recon
sudo chmod +x install-archlinux.sh install-debian.sh parrot-recon.sh
sudo ./install-archlinux.sh   # or sudo ./install-debian.sh on Debian/Ubuntu/Kali
sudo ./parrot-recon.sh -d example.com -t WEB -s
```

---
