---
repo: "aurora-silicon/fedora-aurora"
name: "fedora-aurora"
description: "Fedora Aurora Remix: Apple Silicon RPMs, images, and signed update repository"
readmeQualityOk: true
url: "https://github.com/aurora-silicon/fedora-aurora"
language: "Python"
languages: ["Python"]
languagePcts: [81]
stars: 12
forks: 14
openIssues: 11
closedIssues: 44
watchers: 0
contributors: 17
recentReleases: 10
createdAt: "2026-10-18T09:45:25Z"
lastCommitAt: "2026-12-22T09:52:53Z"
lastReleaseAt: "2026-10-18T15:07:18Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 95
undervaluedScore: 68
maintainers: ["RyanTheTide", "DjDeveloperr", "tuxpepe1893"]
openGraphImageUrl: "https://opengraph.githubassets.com/92b611309db225b0fed24192e3f4b367b74d0e45f44c3fd9268511cc5a38a7cf/aurora-silicon/fedora-aurora"
---

# Aurora Fedora Remix

Fedora-native packaging, image builds and the signed update repository for Aurora on Apple Silicon. The native macOS application lives in [aurora-installer](https://github.com/aurora-silicon/aurora-installer); [alarm-aurora](https://github.com/aurora-silicon/alarm-aurora) and [nixos-aurora](https://github.com/aurora-silicon/nixos-aurora) implement the other distribution choices.

## Build

All hardware sources are pinned by commit and SHA-256 in `sources.json`. RPM specs are under `packages/`; KIWI image configuration is under `images/`. Build a package on Fedora 45 AArch64:

```sh
sudo dnf install rpm-build dnf5-plugins python3 git
AURORA_INSTALL_BUILDDEPS=1 bash scripts/build-rpm aura
```

`out/rpms/` contains the binary RPMs and `out/srpms/` their reproducible source inputs. Kernel, bootloaders and graphics are built natively; matching kernel modules and DTBs come from the same build. `AURORA_BUILD_JOBS` bounds local parallelism.
