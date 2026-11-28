---
repo: "tk103331/goshell"
name: "goshell"
description: "A simple Shell client via MyGo."
readmeQualityOk: true
url: "https://github.com/tk103331/goshell"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["ssh", "terminal", "container", "docker", "k8s", "shell"]
stars: 57
forks: 18
openIssues: 0
closedIssues: 3
watchers: 3
contributors: 2
recentReleases: 7
createdAt: "2021-04-13T07:32:40Z"
lastCommitAt: "2026-11-28T12:11:36Z"
lastReleaseAt: "2026-11-24T17:09:35Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "release_machine"]
healthScore: 99
undervaluedScore: 56
maintainers: ["tk103331", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/cbb87473f94ab06b25a19382520325ff585dbc63effdb0746701fb4bc4687a92/tk103331/goshell"
---

# GoShell

**English** | [简体中文](https://github.com/tk103331/goshell/blob/HEAD/README.zh-Hans.md)

GoShell is a simple terminal GUI client, written in Go via
[MyGo](https://github.com/egoist/mygo). It keeps SSH, Docker and Kubernetes
hosts in one native window, opens terminal sessions under them, and
remembers the hosts in a sidebar.

# Features

- SSH, Docker and Kubernetes hosts. Kubernetes hosts take a kubeconfig and
  context, or a server and token.
- Several sessions per host, listed as children under it in the sidebar.
- A flat list of hosts beside `LOCAL`, with icons and colors telling SSH,
  Docker and Kubernetes apart. Click a host to fold or unfold its sessions;
  the `+` starts new ones.
- A search field in the sidebar that filters hosts and sessions.
- A split middle area: the terminal, and beside it a pane of tabs for files
  and web pages. Double-click a file to open it as what it is: Markdown
  rendered, with a switch to its source; a picture in a preview; any other
  text in the built-in code editor, with syntax highlighting, find and
  replace, line wrapping a button turns on and off, and Save back to the
  local disk, the SSH server, the container or the pod.
