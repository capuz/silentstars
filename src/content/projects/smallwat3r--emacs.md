---
repo: "smallwat3r/emacs"
name: "emacs"
description: "My emacs configuration"
readmeQualityOk: true
url: "https://github.com/smallwat3r/emacs"
language: "Emacs Lisp"
languages: ["Emacs Lisp"]
languagePcts: [99]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2026-01-30T01:02:53Z"
lastCommitAt: "2026-12-24T12:31:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 57
maintainers: ["smallwat3r"]
openGraphImageUrl: "https://opengraph.githubassets.com/cb9e84adc0f490db4738d5cfa64a0ba29bd946ba6bf8d8a3af2aac182e662a9c/smallwat3r/emacs"
---

# smallwat3r's Emacs

Personal configuration in vanilla elisp, for Emacs 30 or later. Many of its
keybindings and workflows come from years of using
[Doom Emacs](https://github.com/doomemacs/doomemacs).

## Installation

```sh
git clone https://github.com/smallwat3r/emacs.git
cd emacs
make link  # symlinks this directory to ~/.emacs.d
```

The first start installs the packages, at the versions pinned in
`elpaca-lock.el`. Some features need more:

- **Search:** `rg` and `fd`
- **Languages:** their tree-sitter grammars, and the LSP servers listed in
  `lisp/sw-eglot.el`
- **Icons:** `M-x nerd-icons-install-fonts`

## Finding your way

The leader key is `SPC`, or `C-SPC` outside normal state, and which-key shows
what can follow it. `SPC m` holds the keys of the current mode.

`init.el` loads the modules of `lisp/`, one for each area, and most keys are in
`lisp/sw-keybindings.el`.

## Maintenance

[elpaca](https://github.com/progfolio/elpaca) manages the packages. To update
them, run `M-x elpaca-update-all`, then `M-x elpaca-write-lock-file` to pin the
new versions.

`make` lists the available commands. CI runs `make test`, `make compile` and
`make check`.
