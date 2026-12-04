---
repo: "casualjim/dot-files"
name: "dot-files"
description: "Configure cachyos with mise to get a moderately secure desktop"
readmeQualityOk: true
url: "https://github.com/casualjim/dot-files"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [65, 33]
topics: ["cachyos", "mise", "niri"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2010-10-27T10:27:01Z"
lastCommitAt: "2026-12-04T19:26:22Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 79
undervaluedScore: 64
maintainers: ["casualjim"]
openGraphImageUrl: "https://opengraph.githubassets.com/511228a04d702231e2961af70d6ff940c25a655feea1069f0df55b50e60987ae/casualjim/dot-files"
---

# dot-files

Everything added on top of a fresh install, driven by [mise](https://mise.jdx.dev).
It has to work on macOS and on two kinds of Linux machine: headless (Arch or CachyOS, or Ubuntu) and
with a desktop (CachyOS). The one desktop so far is `galileo`, a Minisforum AI X1 Pro 470 running
CachyOS with niri and the Noctalia shell (Wayland only). The installer's own defaults
(kernel, firmware, fprintd, snapper, limine, NetworkManager) are deliberately not repeated.

Desktop bootstrap includes `virt-viewer` for virtual machine consoles alongside Remmina.

Nothing secret lives here. See [Secrets](#secrets).
