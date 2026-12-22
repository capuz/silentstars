---
repo: "dotsecenv/dotsecenv"
name: "dotsecenv"
description: "safe environment secrets"
readmeQualityOk: true
url: "https://github.com/dotsecenv/dotsecenv"
homepage: "https://dotsecenv.com"
language: "Go"
languages: ["Go", "MDX", "Shell"]
languagePcts: [51, 23, 20]
topics: ["bash", "environment-variables", "fish", "secure-coding", "zsh"]
stars: 5
forks: 1
openIssues: 18
closedIssues: 39
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-12-14T22:11:06Z"
lastCommitAt: "2026-12-22T12:50:43Z"
lastReleaseAt: "2025-12-27T02:18:47Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 80
maintainers: ["renovate[bot]", "MihaiBojin", "context7[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0d98bf86e3d319a6fbb32ceeca5541f96495247f9a145d4cf853a1d2dffae2c4/dotsecenv/dotsecenv"
---

# dotsecenv

Encrypted environment secrets you can commit, shared by GPG fingerprint.

dotsecenv replaces the `.env` file you cannot commit. It encrypts every value to a list of GPG public keys, and
only the people whose fingerprints are on that list can read the result. That makes the vault file safe to keep
next to your code. You run no server and share no master key.

A vault is an append-only file of signed JSON lines. `secret store` appends a line, and no command rewrites a past
one. Run `git log` over the vault and you can see what was stored, when, and which keys could read it.

The shell plugin reads a `.secenv` file when you enter a directory and exports the secrets it references. Your
project gets its environment without a plaintext file on disk.

Full documentation is at [dotsecenv.com](https://dotsecenv.com).

## Install

```bash
curl -fsSL https://get.dotsecenv.com/install.sh | bash
```

The installer verifies checksums and GPG signatures, then adds the shell plugin, completions, and man pages.
Homebrew and mise work too, as do the signed apt, dnf, and pacman repositories at
[get.dotsecenv.com](https://get.dotsecenv.com):
