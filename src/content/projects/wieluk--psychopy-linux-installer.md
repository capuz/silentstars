---
repo: "wieluk/psychopy_linux_installer"
name: "psychopy_linux_installer"
description: "Installing PsychoPy on Linux can be challenging, so I've created an installer to make the process easier and more streamlined."
readmeQualityOk: true
url: "https://github.com/wieluk/psychopy_linux_installer"
language: "Shell"
languages: ["Shell", "Rust"]
languagePcts: [43, 38]
topics: ["installer", "linux", "psychology", "psychology-experiments", "psychopy", "psychopy3", "python"]
stars: 23
forks: 2
openIssues: 1
closedIssues: 32
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2024-07-09T08:44:02Z"
lastCommitAt: "2026-12-07T12:31:20Z"
lastReleaseAt: "2025-03-19T18:34:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 58
maintainers: ["wieluk", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0c2e5fb85b27111ec40eb276c5ff0d9320420999b0bc43d9d521689d9081f447/wieluk/psychopy_linux_installer"
discussionCount: 1
---

# PsychoPy Installation Script for Linux

)](https://tooomm.github.io/github-release-stats/?username=wieluk&repository=psychopy_linux_installer)

---

This script installs [PsychoPy](https://www.psychopy.org/) on most Linux distributions. It installs the system libraries, Python, wxPython and PsychoPy into their own folder and adds a desktop shortcut, a terminal command and an uninstaller.

**Recommended: [PsychoPy Studio](https://psychopy.org/about/psychopystudio.html), PsychoPy's new app.** It brings its own Python and needs no wxPython, so there are no long builds or dependency issues:

```bash
bash <(curl -LsSf https://github.com/wieluk/psychopy_linux_installer/releases/latest/download/psychopy_linux_installer) --studio
```

Compared to downloading the AppImage yourself, this also installs the system libraries it needs (e.g. `libfuse2`), adds a desktop shortcut and a terminal command, and includes an uninstaller.
