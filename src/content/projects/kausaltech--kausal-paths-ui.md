---
repo: "kausaltech/kausal-paths-ui"
name: "kausal-paths-ui"
description: "The public UI for the Kausal Paths platform"
readmeQualityOk: true
url: "https://github.com/kausaltech/kausal-paths-ui"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 5
forks: 5
openIssues: 0
closedIssues: 24
watchers: 3
contributors: 14
recentReleases: 0
createdAt: "2021-04-15T10:14:43Z"
lastCommitAt: "2026-12-11T08:07:27Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 98
undervaluedScore: 92
maintainers: ["jtuomist", "terotik", "woodwoerk"]
openGraphImageUrl: "https://opengraph.githubassets.com/17d479953a5ad85d434f04cb7b1ebddb88963df14a0643330d47d203ad132cf5/kausaltech/kausal-paths-ui"
---

# Kausal Paths UI

## Getting Started

### Prerequisites

Make sure you have installed the following:

- a package manager (e.g., homebrew for macOS, apt for Ubuntu, etc.)
- git
- nvm (Node Version Manager)
- direnv (auto-loads environment variables)
  - **Beginner Hints**: before `direnv` works you need to hook it into your shell: depending on which shell you're using (find out with `echo $SHELL`)
  - add `eval "$(direnv hook bash)"` to your `~/.bashrc` OR `eval "$(direnv hook zsh)"` to your `~/.zshrc` (create those files if they don't exist yet).
  - After that, restart the terminal or run `source ~/.bashrc` OR `source ~/.zshrc`.

### Initial setup

#### 1.)

When cloning the repo, you should pass `--recurse-submodules` to the `git clone` invocation to ensure you also
get the `kausal_common` submodule checked out.

```bash
git clone --recurse-submodules
```

If you already have a pre-existing clone, you can update the submodule with:

```bash
git submodule update --init
```

The private model-editor assistant is pinned as an optional submodule and is
skipped by normal recursive updates. Kausal developers with repository access
can initialize it explicitly:
