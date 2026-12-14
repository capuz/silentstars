---
repo: "wkonsek/k2"
name: "k2"
description: "kubectl, elevated"
readmeQualityOk: true
url: "https://github.com/wkonsek/k2"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-25T21:10:28Z"
lastCommitAt: "2026-12-14T09:12:27Z"
lastReleaseAt: "2026-10-28T13:49:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 59
maintainers: ["wkonsek"]
openGraphImageUrl: "https://opengraph.githubassets.com/94553ce3e7ff6fd01e92f8572c4307572b8588a81a885eb7fd564b60b8483e69/wkonsek/k2"
---

**kubectl, elevated.** A terminal UI for working with several Kubernetes clusters side by side.

k2 puts clusters in tmux-style panes and tabs. Each pane has its own
kubeconfig, context and namespace, so kind, staging and OpenShift can sit
on one screen.

- Pane and tab keys work like tmux, behind a `ctrl+a` prefix.
- vim, shells and cluster edits run *inside* a pane; the others keep going.
- k2 just runs `kubectl`, so anything the cluster serves works: built-in
  kinds, CRDs, OLM, OpenShift Routes and Projects.
- When you quit, your shell lands on the focused pane's cluster and namespace.

Inspired by [k9s](https://k9scli.io/)
([github.com/derailed/k9s](https://github.com/derailed/k9s)). A lot of the
same ideas will feel familiar: `:` commands, short names (`:sts`, `:svc`),
xray, `0` for all namespaces, `i` to set an image. k2 adds splits, sessions
that come back, and a few workflows of its own.

## Install

Linux, with `kubectl` on `PATH`.

**Install script (linux/amd64).** Downloads the newest `.deb` or `.rpm` from
the releases page and installs it. Run it again to update; it no-ops if you
already have the latest. `K2_VERSION=<tag>` pins a release.
