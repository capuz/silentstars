---
repo: "GRimAce11/Keel"
name: "Keel"
description: "Understand an iOS or Android codebase you didn't write. A CLI and MCP server showing architecture, dependencies and what a change affects, with file and line. Works offline."
readmeQualityOk: true
url: "https://github.com/GRimAce11/Keel"
homepage: "https://github.com/GRimAce11/Keel/blob/main/REFERENCE.md"
language: "Swift"
languages: ["Swift"]
languagePcts: [86]
topics: ["cli", "ios", "static-analysis", "swift", "swiftui", "xcode", "code-comprehension", "codebase-analysis", "ios-architecture", "ai-agents"]
stars: 6
forks: 1
openIssues: 4
closedIssues: 10
watchers: 5
contributors: 3
recentReleases: 0
createdAt: "2026-09-10T13:03:40Z"
lastCommitAt: "2026-12-29T05:38:49Z"
lastReleaseAt: "2026-09-21T07:41:58Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded"]
healthScore: 89
undervaluedScore: 51
maintainers: ["GRimAce11", "chethannayak797-cell", "wilsonccccc"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1364168620/242fb159-ba1b-46ea-846e-1edc7362385e"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/chethannayak"]
discussionCount: 0
---

# ⚓ Keel

### Understand an iOS or Android codebase you did not write — from the terminal.

---

## Install

Pick your computer, paste the command into a terminal, and you're done.

### macOS

```bash
brew install GRimAce11/tap/keel
```

`brew: command not found`? Install [Homebrew](https://brew.sh) first, then run it again.

### Linux

```bash
curl -fsSL https://raw.githubusercontent.com/GRimAce11/Keel/main/install.sh | sh
```

### Windows

1. In PowerShell, run `wsl --install` ([Microsoft's guide](https://learn.microsoft.com/windows/wsl/install)).
2. Open the Ubuntu terminal.
3. Run the Linux command above.

### Check that it worked

```bash
keel --version
```

A version number means Keel is ready. Next, go to [Try it](#try-it).

> **macOS** reads iOS and Android projects. **Linux and Windows** read Android
> projects only, since iOS projects need a Mac.

- **`keel: command not found` on Linux or WSL.** Add Keel's folder to your `PATH`:

  ```bash
  echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc && source ~/.bashrc
  ```

  Using zsh? Replace `~/.bashrc` with `~/.zshrc`.
