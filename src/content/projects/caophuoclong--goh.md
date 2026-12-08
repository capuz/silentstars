---
repo: "caophuoclong/goh"
name: "goh"
description: "Fig-style terminal autocomplete. Local, open source, no account. Built in Rust, with zsh as the primary target."
readmeQualityOk: true
url: "https://github.com/caophuoclong/goh"
language: "Rust"
languages: ["Rust"]
languagePcts: [81]
topics: ["autocomplete", "cli", "developer-tools", "linux", "macos", "rust", "shell", "terminal", "zsh"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-27T06:57:49Z"
lastCommitAt: "2026-12-08T13:45:47Z"
lastReleaseAt: "2026-10-28T14:58:43Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 64
maintainers: ["caophuoclong", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b5a9764ad8140756cee31bea4b1be9b6502c7c0f6e77efcc01c3f63827f57b5/caophuoclong/goh"
---

Subcommands, flags, branches and files with descriptions, as you type. Local, no account, open source.

## Why goh

- **Suggestions as you type.** Subcommands, flags, arguments and paths, each with a description. 191 commands are
  bundled, and any other one gets a spec from its own `--help`.
- **It knows your project and your machine.** Git branches, `package.json` scripts, Makefile targets, compose
  services, Docker volumes, tmux sessions, systemd units and running processes.
- **Pick it and go.** Tab inserts the suggestion; Enter on the one you moved to inserts it and runs the line.
- **A warning before the damage.** `git push --force` shows `⚠ overwrites the remote branch`, and `kubectl delete`
  says which context it acts on.
- **Forgives slips.** `git chekcout` still finds `checkout`.
- **Works in your shell and terminal.** zsh on macOS and Linux, PowerShell on Windows, plus bash and Nushell, in your
  terminal's own colours. In zsh and PowerShell the menu is a popup at the cursor where the terminal allows it, and a
  framed box everywhere else.
- **Stays on your machine.** No account, no cloud.
