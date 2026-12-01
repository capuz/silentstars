---
repo: "mohnya-org/TartDesk"
name: "TartDesk"
description: "macOS desktop app for managing Tart virtual machines and OCI images"
readmeQualityOk: true
url: "https://github.com/mohnya-org/TartDesk"
language: "Swift"
languages: ["Swift", "Python"]
languagePcts: [68, 25]
topics: ["apple-silicon", "desktop-app", "gui", "macos", "mv", "oci", "swftui", "swift", "tart", "virtual-machine"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-03-14T03:54:24Z"
lastCommitAt: "2026-12-01T09:09:01Z"
lastReleaseAt: "2026-12-01T06:18:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 84
undervaluedScore: 51
maintainers: ["Moomo"]
openGraphImageUrl: "https://opengraph.githubassets.com/28a244edd926a82d1fcf24cb3f2eae515b9b77a93f759f9ebf0fdf590e829284/mohnya-org/TartDesk"
---

Browse images, configure a VM, and open an SSH session from one window.
  &nbsp;·&nbsp; macOS 14 or later &nbsp;·&nbsp; Powered by <a href="https://github.com/cirruslabs/tart">Tart</a>

## From image to running VM

1. **Choose a starting point.** Browse **Local** for your machines or **OCI** for cached images. Select an image and choose **Create Local VM** to give it a runnable local copy. The **+** button also lets you clone an existing VM or create an empty one.
2. **Choose how to run it.** Select the local VM and click **Run** for a graphical session, or choose **Run Headless** from the adjacent menu.
3. **Connect from your Mac.** Once the guest has an IP address and an SSH server, copy the SSH command or choose **Open in Terminal**. The **Guest Agent** card reports whether the guest supports `tart exec`.

## Tune each machine

Stop the VM and click the gear beside its name. Change its CPU count, memory, disk size or display resolution. Add a host folder under **Shared Folders** and TartDesk attaches it on the next run. macOS guests normally expose it under `/Volumes/My Shared Files`.
