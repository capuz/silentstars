---
repo: "en3sis/figxit"
name: "figxit"
description: "Native autocomplete popup for the macOS and Linux terminal. The completion part of Fig, rebuilt as a local app. No account, no AI, no telemetry."
readmeQualityOk: true
url: "https://github.com/en3sis/figxit"
homepage: "https://figxit.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [78]
topics: ["ghostty", "terminal", "tmux", "tool", "zsh", "fig-alternative", "autocomplete", "zsh-completions", "bash-completion", "cli-completion"]
stars: 133
forks: 23
openIssues: 12
closedIssues: 72
watchers: 1
contributors: 13
recentReleases: 10
createdAt: "2026-10-05T05:13:24Z"
lastCommitAt: "2026-12-29T17:08:18Z"
lastReleaseAt: "2026-11-03T18:24:45Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 97
undervaluedScore: 37
maintainers: ["en3sis"]
openGraphImageUrl: "https://opengraph.githubassets.com/7381858c4e6788076afcbcfa7ebc5619b79b320be15c298b6d25a9954be0b54a/en3sis/figxit"
discussionCount: 1
---

# Figxit

Inline or IDE autocomplete for your terminal, on macOS and Linux. See commands, subcommands, options, files, Makefile targets, and `package.json` scripts as you type, in zsh, bash, and fish.

- **Its own completions** for 800+ tools, updated once a day
- **What you use most comes first**, for each project
- **Typing never waits for the list**
- **Free and open source.** No account, no AI, no telemetry

## Install

Version 1.0 is in beta. To try it on macOS or Linux:

```bash
curl -fsSL https://github.com/en3sis/figxit/releases/download/preview/get.sh | sh
```

`figxit update` installs new betas, and 1.0 when it is out.

The script checks the download, installs Figxit into `~/.local/lib/figxit`, links `~/.local/bin/figxit`, and opens Quick Config. Press Enter for the settings it found, or change them first. It adds one line to your shell's startup file. Then open a new terminal and type a command.

You need macOS 13 or later on Apple Silicon, or Linux on x86_64 or arm64, and zsh, bash 5, or fish 4. The bash that comes with macOS is 3.2, which is too old.
