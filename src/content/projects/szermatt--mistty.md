---
repo: "szermatt/mistty"
name: "mistty"
description: "Alacritty-based terminal that lets you use Emacs commands in the terminal."
readmeQualityOk: true
url: "https://github.com/szermatt/mistty"
language: "Emacs Lisp"
languages: ["Emacs Lisp", "Rust"]
languagePcts: [79, 21]
topics: ["emacs", "fish-shell", "shell", "terminal"]
stars: 247
forks: 10
openIssues: 8
closedIssues: 56
watchers: 10
contributors: 4
recentReleases: 1
createdAt: "2023-08-24T19:00:21Z"
lastCommitAt: "2026-12-24T10:43:56Z"
lastReleaseAt: "2026-10-03T09:37:55Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 94
undervaluedScore: 40
maintainers: ["szermatt"]
openGraphImageUrl: "https://opengraph.githubassets.com/2124bc08afc176d8f67f97592d25b437b8b6cc53c7f05399c9c6cb55959aae11/szermatt/mistty"
discussionCount: 16
---

# MisTTY, a terminal for Emacs with shell/comint behavior

**MisTTY** is a terminal application for Emacs 29.1 and up that allows
using Emacs commands, like `yank`, `yank-pop`, `hippie-completion`,
`completion-at-point` or `abbrev-mode` inside of the terminal, inside
and outside of prompts.

This is also a full-featured, modern terminal, with support for, among
others:

- 24bit colors
- hyperlinks with OSC 8
- mouse clicks and selection
- the Kitty keyboard protocol
- reporting the current directory with OSC 7

> **Note**
>
>
> Terminal support is provided by [alacritty](https://alacritty.org),
> with the help of an Emacs module. Without that module, MisTTY
> falls back to using the more limited Emacs built-in terminal `eterm`.
> To avoid that install the module with `M-x mistty-install` or `M-x
> mistty-install-dwim`. For more details, head over to
> https://mistty.readthedocs.io/en/latest/usage.html#module-with-alacritty

`M-x mistty` creates a buffer with an interactive shell. See
[launching](https://mistty.readthedocs.io/en/latest/usage.html#launching)
for details.
