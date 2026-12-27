---
repo: "heckerpowered/Jvav"
name: "Jvav"
description: "Jvav is a programming language first purposed by Dr. Haoyang Zhang and implemented by Heckerpowered"
readmeQualityOk: true
url: "https://github.com/heckerpowered/Jvav"
language: "C++"
languages: ["C++"]
languagePcts: [88]
stars: 27
forks: 5
openIssues: 0
closedIssues: 7
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2024-05-25T08:11:03Z"
lastCommitAt: "2026-12-27T15:25:17Z"
lastReleaseAt: "2026-12-21T11:29:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 69
maintainers: ["heckerpowered"]
openGraphImageUrl: "https://opengraph.githubassets.com/229ab8f187b1174d20fc1a6c27cb139ca11320ca3df0e9ae29d6db4c5fac44d6/heckerpowered/Jvav"
discussionCount: 1
---

Jvav is a programming language under active development. Its open-source compiler, **Mamba**, implements a subset of the [working draft](#language-specification).

This repository contains Mamba and the Jvav standard library, language server and VS Code extension.

## Getting started

On Windows x64, run the [PowerShell installer](https://github.com/heckerpowered/Jvav/blob/HEAD/docs/website/install.ps1) in Windows PowerShell 5.1 or PowerShell 7. It adds KDJ to the current session and your user PATH.

```powershell
irm https://jvav.heckerpowered.net/install.ps1 | iex
```

On Linux x64 or an Apple Silicon Mac, run the [Bash installer](https://github.com/heckerpowered/Jvav/blob/HEAD/docs/website/install.sh).

```sh
curl -fsSL https://jvav.heckerpowered.net/install.sh | bash
```

The Bash installer adds `~/.kdj/current/bin` to your Bash or Zsh startup file. Open a new terminal or run the printed export command.

On all three platforms, use `kdj --version` to see the installed version and `kdj update` to update it. See [KDJ installation](https://github.com/heckerpowered/Jvav/blob/HEAD/docs/kdj.md#install-and-update) for version selection and PATH options.
