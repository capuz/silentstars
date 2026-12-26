---
repo: "tarilka0gg/underterm"
name: "underterm"
description: "A fast, light terminal for Wayland and X11 with kitty graphics, built for pictures and video under the text."
readmeQualityOk: true
url: "https://github.com/tarilka0gg/underterm"
language: "C"
languages: ["C"]
languagePcts: [95]
stars: 31
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 86
recentReleases: 10
createdAt: "2026-12-18T20:46:27Z"
lastCommitAt: "2026-12-26T20:45:17Z"
lastReleaseAt: "2026-12-26T00:45:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 41
maintainers: ["tarilka0gg", "pkowwww", "ametistik1337"]
openGraphImageUrl: "https://opengraph.githubassets.com/8634c94fce3babf486dedffd6ed518d1c307b1074dc8c2297de49294fd05caef/tarilka0gg/underterm"
---

# underterm

A fast, light terminal for Wayland and X11.

It is built for pictures and video *under* the text: programs like [`yt`](https://github.com/tarilka0gg/ytcli) and [underlay](https://github.com/tarilka0gg/underlay) hand it a frame through shared memory and it shows that frame pixel for pixel, with the text on top.

## What it is

underterm is a small terminal written in C. It draws on the CPU straight into the window's buffers: no GPU needed, no toolkit. A window takes 5 to 6 MB when it is opened, about 10 when it is full of text and 6 to 7 once that is quiet, and a program inside it runs after 2 ms (4 to 5 the first time, before underterm has kept which fonts it was given).

Two programs are built from one source: `underterm`, a native Wayland client (no Xwayland), and `underterm-x11`.

What it does:
