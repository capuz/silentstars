---
repo: "aduverger/lumiere"
name: "lumiere"
description: "Your agent, inside the diff."
readmeQualityOk: true
url: "https://github.com/aduverger/lumiere"
homepage: "https://lumiere.computer"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["cli", "code-review", "git", "llm", "tui", "agent", "diff"]
stars: 31
forks: 1
openIssues: 2
closedIssues: 24
watchers: 0
contributors: 41
recentReleases: 10
createdAt: "2026-11-18T16:27:11Z"
lastCommitAt: "2026-12-21T19:47:46Z"
lastReleaseAt: "2026-12-08T18:21:48Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 49
maintainers: ["aduverger", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1463051439/73651632-e4d2-4521-b61a-332fcc25f5e6"
discussionCount: 0
---

Lumiere is a fast, side-by-side terminal diff viewer for reviewing code with your coding agent. Comment on any line and read the agent's reply in the same thread, right inside the diff.

https://github.com/user-attachments/assets/48b529a3-bca1-42be-812f-800afa171375

```bash
curl -fsSL https://lumiere.computer/install.sh | sh
```

Other install methods (Homebrew, Cargo, mise, Nix) are listed under [Install](#install).

## How it works

1. **Open any diff:** working tree changes, a feature branch (`origin/main...-`), a commit range, a GitHub PR (`--pr 123`), or a multi-repo workspace folder.
2. **Comment right on the code:** focus a hunk (`[` / `]`), select lines with `v` or the mouse, press `i`, and hit `Enter` to send immediately (or `Alt+Enter` / `Ctrl+S` to queue a batch and send together with `s`).
3. **Iterate inside the thread:** Lumiere sends the file, lines, code context, and reply command to your coding agent. When the agent answers with `lumiere thread reply`, its Markdown response appears live inside the open viewer.
