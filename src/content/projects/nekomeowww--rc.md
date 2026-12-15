---
repo: "nekomeowww/rc"
name: "rc"
description: "☁️💻 I don't like agent sandboxes, they are not that persistance, scalable and performant. Try the rc style, Remote Computer? Remote Control? Remote Coding? Rollout Coding agent? You can have them here."
readmeQualityOk: true
url: "https://github.com/nekomeowww/rc"
language: "Go"
languages: ["Go"]
languagePcts: [98]
stars: 17
forks: 3
openIssues: 4
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-08-13T15:46:35Z"
lastCommitAt: "2026-12-15T15:06:12Z"
lastReleaseAt: "2026-08-30T14:47:20Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 34
maintainers: ["renovate[bot]", "nekomeowww", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/99b823085dea5b293f458fa09d16718d47ed34c03d77fd704e09566a0204b70e/nekomeowww/rc"
discussionCount: 0
---

<source
    width="100%"
    srcset="./docs/images/cover-dark.webp"
    media="(prefers-color-scheme: dark)"
  />
  <source
    width="100%"
    srcset="./docs/images/cover-light.webp"
    media="(prefers-color-scheme: light), (prefers-color-scheme: no-preference)"
  />

`rc` runs persistent, Kubernetes-native development workspaces and agent sandboxes.

- **Git-native storage**: **Repositories** mirror Git remotes on PVCs; **Worktrees** branch off as independent CSI volume clones without re-cloning remotes.
- **Persistent Workspaces**: Long-lived Pods with persistent home directories, credentials, hot-mounted Worktrees, and `rc-kube` process supervision that survives terminal disconnects.
- **Multi-environment Workspaces (`WorkspaceEnvironment` & `EnvSpec`)**: Define reusable Home and Prefix environments declaratively with `EnvSpec` (`pixi`, `proto`, `mise`, dotfiles, system packages) or interactively with `rcctl env edit` / `commit`, mount multiple environments in one Workspace, and switch toolchains per shell with `rc-env`.
