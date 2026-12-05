---
repo: "urwithajit9/evnx"
name: "evnx"
description: "A comprehensive CLI tool for managing .env files — validation, secret scanning, and format conversion."
readmeQualityOk: true
url: "https://github.com/urwithajit9/evnx"
homepage: "https://evnx.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["cli", "devops", "devtools", "dotenv", "env", "environment-variables", "pre-commit", "rust", "secret-scanning"]
stars: 46
forks: 8
openIssues: 4
closedIssues: 11
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-02-20T11:54:44Z"
lastCommitAt: "2026-12-05T19:35:04Z"
lastReleaseAt: "2026-03-19T10:04:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 48
maintainers: ["urwithajit9"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1162547770/7f090a95-ccd3-4edd-9112-9dbac8085dcd"
discussionCount: 0
---

# evnx

A CLI tool for managing `.env` files — validation, secret scanning, format conversion, and
migration to cloud secret managers. It also syncs them end-to-end encrypted, so the server
stores only ciphertext it cannot read — with a limit worth knowing before you rely
on it, in [Cloud sync](#cloud-sync).

[Website](https://www.evnx.dev) | [Getting Started](https://github.com/urwithajit9/evnx/blob/HEAD/docs/GETTING_STARTED.md) | [Changelog](https://github.com/urwithajit9/evnx/blob/HEAD/CHANGELOG.md) | [Stability](https://github.com/urwithajit9/evnx/blob/HEAD/docs/STABILITY.md)

---

## One-minute start

```bash
curl -fsSL https://evnx.dev/install.sh | bash   # other ways: Installation, below
evnx init        # a .env.example, a .env and the .evnx.toml contract
evnx validate    # check .env against the template
evnx scan        # look for secrets in the project
```

If `evnx: command not found` follows the install, the installer printed a "Use it now"
line: paste it, and see [Installation](#linux--macos) for keeping it.

---
