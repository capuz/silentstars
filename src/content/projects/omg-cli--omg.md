---
repo: "omg-cli/omg"
name: "omg"
description: "A Rust CLI for managing system packages and language runtimes through one interface."
readmeQualityOk: true
url: "https://github.com/omg-cli/omg"
homepage: "https://getomg.dev/"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [54, 29]
topics: ["cli", "package-manager", "runtime"]
stars: 6
forks: 0
openIssues: 4
closedIssues: 313
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-01-13T10:08:19Z"
lastCommitAt: "2026-12-01T22:58:34Z"
lastReleaseAt: "2026-01-16T00:12:01Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 74
maintainers: ["Paperclip-Paperclip", "PyRo1121"]
openGraphImageUrl: "https://opengraph.githubassets.com/51f6bb0cf7c51127488747a48c5bbc7eb0e5022b143c4b81211f71d1675e1eab/omg-cli/omg"
fundingLinks: ["GITHUB:https://github.com/PyRo1121"]
discussionCount: 1
---

# OMG

**Packages. Runtimes. Security. One command.**

OMG brings system packages, language runtimes, developer tools, project tasks, and
vulnerability evidence into one Rust CLI. It gives Arch, Debian, Ubuntu, Fedora,
and Apple silicon macOS one consistent, security-first workflow without making you
assemble a different toolchain on every machine.

[Install](#install) · [Why OMG](#why-omg) · [Security](#security-is-part-of-the-workflow) · [Platforms](#supported-platforms) · [Docs](https://getomg.xyz/docs)

```bash
omg search ripgrep              # one search command on every supported system
omg install ripgrep --dry-run   # inspect the package plan before changing anything
omg use node 24                 # install and select a project runtime
omg run test                    # run the task this project already defines
omg audit scan                  # fetch advisories and show vulnerability evidence
```

The daemon is optional for package operations and vulnerability scanning.
It keeps package indexes, vulnerability results, and status
snapshots warm; `omg audit scan` scans directly when the daemon is absent.
