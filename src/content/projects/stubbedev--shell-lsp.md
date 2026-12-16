---
repo: "stubbedev/shell-lsp"
name: "shell-lsp"
description: "Language server for bash, zsh and POSIX sh - full LSP coverage with dialect auto-detection"
readmeQualityOk: true
url: "https://github.com/stubbedev/shell-lsp"
homepage: "https://stubbedev.github.io/shell-lsp/"
language: "Go"
languages: ["Go"]
languagePcts: [96]
stars: 22
forks: 2
openIssues: 0
closedIssues: 178
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-10T13:39:16Z"
lastCommitAt: "2026-12-16T09:09:48Z"
lastReleaseAt: "2026-10-12T22:51:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 54
maintainers: ["stubbedev"]
openGraphImageUrl: "https://opengraph.githubassets.com/44fbe25f157ce290b695b52e4addc0984324a5fb456e5a464c82ccb311226d50/stubbedev/shell-lsp"
---

# shell-lsp

shell-lsp is a language server and command-line linter and formatter for shell
scripts (bash, zsh, POSIX sh, dash and ksh) and for the files that embed shell:
justfiles, Makefiles, Dockerfiles and Nix, plus HCL with docker-bake files. It began as a shell server and grew
to follow shell into those files, and then to understand each of them as a
language of its own. A `.zsh` file and a `flake.nix` get the same depth.

- **Every shell by its own rules.** Each dialect has its own parser and is
  detected per file. zsh is linted as zsh, which ShellCheck refuses to do.
- **Nix without an evaluator.** Flakes, modules and overlays are followed from
  source, in a fraction of the memory nixd uses ([measured](#performance)).
- **The languages are connected.** Shell in a recipe, a `RUN` instruction or a
  Nix string is checked where it stands, and fixes are written back in the
  host's syntax.
- **One binary replaces a toolbox:** shellcheck, shfmt, man, Hadolint, statix,
  deadnix and nixfmt, with their check codes, directives and flags.
- **Compatibility is measured** against ShellCheck on 4,716 scripts and nixfmt on
  every file of nixpkgs.
