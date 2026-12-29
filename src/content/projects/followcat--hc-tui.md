---
repo: "followcat/hc-tui"
name: "hc-tui"
description: "A terminal UI for herdr-core (hc): sidebar with live agent status, tabs, splits, herdr-style keys, local or over SSH. Unofficial."
readmeQualityOk: true
url: "https://github.com/followcat/hc-tui"
homepage: "https://followcat.github.io/hc-tui/"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["ai-agents", "coding-agents", "herdr", "ratatui", "rust", "ssh", "terminal", "terminal-ui", "tui"]
stars: 125
forks: 23
openIssues: 0
closedIssues: 29
watchers: 2
contributors: 16
recentReleases: 10
createdAt: "2026-11-04T06:58:30Z"
lastCommitAt: "2026-12-29T05:34:46Z"
lastReleaseAt: "2026-11-16T00:52:21Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 100
undervaluedScore: 39
maintainers: ["followcat", "yebei199", "ogre0403"]
openGraphImageUrl: "https://opengraph.githubassets.com/d143063bb76ee0d2cf5b9ec25fd9ccf72c518183dcd3aed41b4df99180555c6e/followcat/hc-tui"
---

Run Claude Code, Codex, Gemini, Cursor, Devin, OpenCode, and Antigravity locally, inside Docker containers, on headless servers, or over plain SSH.

---

## In action

---

## Install

```sh
curl -fsSL https://followcat.github.io/hc-tui/install.sh | sh
```

Installs `hc-tui` into `~/.local/bin` without `sudo`, verifies the archive against the release's `sha256sums.txt`, and installs official `hc` if it isn't already present.

| Platform | Target | Status |
|---|---|---|
| **Linux x86_64** | `x86_64-unknown-linux-musl` | Static binary &middot; daily driver |
| **Linux aarch64** | `aarch64-unknown-linux-musl` | Static binary &middot; CI verified |
| **macOS arm64** | `aarch64-apple-darwin` | CI verified &middot; live-tested on Apple Silicon with official `hc` |
| **macOS Intel** | `x86_64-apple-darwin` | CI verified (not yet tried on Intel Mac hardware) |

```sh
curl -fsSL https://followcat.github.io/hc-tui/install.sh \
  | HC_TUI_VERSION=v0.1.64 HC_TUI_INSTALL_DIR=~/.local/bin HC_TUI_SKIP_CORE=1 sh
```

See [docs/install.md](https://github.com/followcat/hc-tui/blob/HEAD/docs/install.md) for checksum tools, package-manager safeguards, and uninstall instructions.

---
