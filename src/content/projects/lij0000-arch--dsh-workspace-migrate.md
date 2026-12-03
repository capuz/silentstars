---
repo: "lij0000-arch/dsh-workspace-migrate"
name: "dsh-workspace-migrate"
description: "Workspace-scoped DeepSeek Harness migration: conversations, project files and attachments with path remapping"
originalDescription: "Workspace-scoped DeepSeek Harness migration: conversations, project files and attachments with path remapping"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/lij0000-arch/dsh-workspace-migrate"
homepage: "https://www.npmjs.com/package/dsh-workspace-migrate"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["backup", "deepseek-harness", "dsh-plugin", "migration", "session"]
stars: 6
forks: 1
openIssues: 2
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-05T09:53:12Z"
lastCommitAt: "2026-11-22T10:30:20Z"
lastReleaseAt: "2026-11-14T06:26:26Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 53
maintainers: ["lij0000-arch"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd02887c32554e72f75b1952853fe258d07642474d5bd21bf658d5889f84c3d9/lij0000-arch/dsh-workspace-migrate"
---

# dsh-workspace-migrate

Package the **workspaces, conversation records, and project files** on one computer, take them with you, restore them on another computer, and keep chatting.

This is not a copy of the `~/.dsh` directory. Conversations are rebuilt through Harness's official service, so the sidebar, titles, archive status, and attachment references on the new machine all work normally, instead of being a pile of files that can't be opened.

> Official repository: **https://github.com/lij0000-arch/dsh-workspace-migrate**. The npm package name `dsh-workspace-migrate` is published only from this repository; other repositories with the same name are derived versions of this project.

## Installation

One command; the package comes only from npm:

```bash
dsh plugin --profile desktop add dsh-workspace-migrate
```

`--profile` specifies which profile to install into (for the desktop app it is `desktop`; `dsh web` is usually `web`; the profile name is the directory name under `~/.dsh/profiles`). For multiple profiles, install once for each.
