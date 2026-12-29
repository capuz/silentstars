---
repo: "xiray-xia/dsh-remote-vs"
name: "dsh-remote-vs"
description: "VSCode-style remote SSH development for DSH: host manager, helper deploy pipeline, remote files/terminal/git, transparent remote execution."
originalDescription: "VSCode-style remote SSH development for DSH: host manager, helper deploy pipeline, remote files/terminal/git, transparent remote execution."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xiray-xia/dsh-remote-vs"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [49, 48]
topics: ["dsh-plugin", "deepseek", "ssh", "remote-development"]
stars: 9
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-14T02:33:05Z"
lastCommitAt: "2026-12-29T13:42:28Z"
lastReleaseAt: "2026-11-18T09:29:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 60
maintainers: ["xiray-xia"]
openGraphImageUrl: "https://opengraph.githubassets.com/f750a262443a166dfc058e94f96193bc41153bf0aab4eee299a0dc28e3a41cc4/xiray-xia/dsh-remote-vs"
---

中文 | [English](https://github.com/xiray-xia/dsh-remote-vs/blob/HEAD/README.en.md)

SSH host management + helper push pipeline inside the Host process + **VS Code-style remote workbench**
(Explorer / Search / Source Control / commit graph and commit detail panel / multi-tab editor / floating editor / side-by-side Diff / multiple terminals / port forwarding).
Hosts are configured in DSH Settings ("Remote Hosts" item); the "Remote Workbench" page is in the right sidebar.
**The editor in the sidebar "Remote Workbench" is the default view**: opening a file switches the entire column to the editor; closing the last file automatically returns to the directory.
The appearance matches the local sidebar plugin (VS Code opaque code background, tab bar, info bar, image preview, find/word wrap/font size).
The **Remote Editor** tab in the session view slot is an optional full-width view — the expand button in the info bar switches to it, and the collapse button switches back; both views share the same buffer.
Starting from P2, native tools transparently run remotely within the remote workspace (see below).
