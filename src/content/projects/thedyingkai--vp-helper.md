---
repo: "thedyingkai/vp-helper"
name: "vp-helper"
description: "Ubuntu XCPC virtual contest helper for QOJ, Codeforces ICPC and Gym"
originalDescription: "Ubuntu XCPC virtual contest helper for QOJ, Codeforces ICPC and Gym"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/thedyingkai/vp-helper"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 16
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-10-08T05:52:42Z"
lastCommitAt: "2026-12-01T09:02:15Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 32
maintainers: ["thedyingkai", "Jiangys-Crz", "wzh641421"]
openGraphImageUrl: "https://opengraph.githubassets.com/9e0d218a467e91ca59f06879607358d5c8ae8d9570def39d1ea11e55c3a83aa1/thedyingkai/vp-helper"
---

# VP Helper

Terminal assistant for XCPC contests on Ubuntu. It supports virtual participation on QOJ, Codeforces ICPC, and Codeforces Gym, and official team participation in UCup. The top of the screen shows standings and the full submission history, and a regular shell stays available below in the contest directory.

Current version: 0.1.23.

## Installation

Supports Ubuntu 22.04 / 24.04. The repository ships a standalone Python 3.12 runtime and dependency wheels for Linux x86_64. The installer uses an isolated environment and keeps the system Python.

```bash
git clone https://github.com/thedyingkai/vp-helper.git
cd vp-helper
bash install.sh
```

After installation, `vp`, `ucup`, and `submit` can be used from any directory. The Python runtime and dependencies can be installed offline from the repository. If tmux is not installed on the system, the installer installs it via apt.

To update a Git-cloned repository, pull the latest changes and re-run the installer:

```bash
git pull --ff-only
bash install.sh
```
