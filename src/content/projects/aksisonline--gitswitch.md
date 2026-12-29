---
repo: "aksisonline/gitswitch"
name: "gitswitch"
description: "The fastest way to setup and manage Git Profiles. A terminal UI + CLI to switch git identities, SSH keys, GPG signing, and GitHub profiles instantly."
readmeQualityOk: true
url: "https://github.com/aksisonline/gitswitch"
homepage: "https://gitswitch.dev"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["gh", "git", "git-config", "github", "local", "cli", "cli-tool", "developer-tools", "devtools", "identity-management"]
stars: 51
forks: 4
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-04-20T17:16:49Z"
lastCommitAt: "2026-12-29T12:00:58Z"
lastReleaseAt: "2026-04-26T20:45:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 95
undervaluedScore: 46
maintainers: ["aksisonline", "claude", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1216208214/cd4d5acd-0df4-4c6c-824c-a7075c1aa74a"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/aksisonline"]
discussionCount: 0
---

Manage your git identities without touching config files. Switch the name, email, SSH key, and GitHub account used for your commits — instantly. Docs live at the [site](https://gitswitch.dev); this repo's `docs/` is their source.

**New to git entirely?** Run `gitswitch` — the first run checks git and `gh` are installed (offers to install them), then walks you through connecting a GitHub account and filling in name, email, and keys. You don't need a second account for this to be worth it.

---

## Why not just use `gh auth switch`?

`gh` (GitHub CLI) manages **API credentials** — the OAuth tokens that let `gh pr create`, `gh issue list`, etc. work. Switching with `gh auth switch` changes which account the `gh` CLI operates under.

It does **not** change your **git commit identity**.

Your commit identity — the name and email baked into every `git commit` — comes from:

```
git config --global user.name  "Your Name"
git config --global user.email "you@example.com"
```

These are independent. You can have `gh` authenticated as your work account while every commit shows your personal email. The two tools solve different problems:
