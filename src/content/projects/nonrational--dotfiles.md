---
repo: "nonrational/dotfiles"
name: "dotfiles"
description: ":neckbeard: Mostly macOS with a dash of GNU/Linux."
readmeQualityOk: true
url: "https://github.com/nonrational/dotfiles"
language: "Vim Script"
languages: ["Vim Script", "JavaScript"]
languagePcts: [39, 25]
topics: ["dotfiles", "vimrc", "screenrc", "rcfiles", "linux", "bash", "git", "gitconfig"]
stars: 9
forks: 3
openIssues: 14
closedIssues: 19
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2012-02-19T21:58:38Z"
lastCommitAt: "2026-12-12T18:45:35Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 88
undervaluedScore: 72
maintainers: ["nonrational", "nonreagent", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/abf0942cbc8d5792286e58a108041d06484c6221ae39b3ea57543544ba17fed2/nonrational/dotfiles"
---

## nonrational/dotfiles

_Architectural Digest_ for `$HOME`.

# Installation

```shell
curl -sS https://nonration.al/setup.sh | bash
```

## What `setup.sh` does

On a Mac, `setup.sh` will...

1. Install the Xcode Command Line Tools if they are missing.
2. Install Homebrew if missing, then run `brew bundle`.
3. Make Homebrew's bash your login shell (needs `sudo`).
4. Initialize git submodules.
5. Symlink `home/` into `$HOME` (`deploy.sh`).
6. Link the Karabiner and Sublime Text configs, load the clipboard bridge launch agent, and run `gh auth login`.
7. Turn off "reopen windows on login", then apply the macOS defaults table and `scripts/macos-bootstrap.sh`.
8. Reboot, only if this run applied the defaults for applications like iTerm, Amphetamine, and Moom.

On Linux, `setup.sh` initializes git submodules and deploys the `home/` symlinks.

### Checkpoints

A few steps along the way require human input. The script prints a numbered instruction, exits 1, and resumes when re-run.
