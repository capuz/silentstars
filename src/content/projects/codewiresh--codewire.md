---
repo: "codewiresh/codewire"
name: "codewire"
description: "Local and cloud sandboxes for agents and their humans."
readmeQualityOk: true
url: "https://github.com/codewiresh/codewire"
homepage: "https://codewire.sh"
language: "Rust"
languages: ["Rust"]
languagePcts: [70]
topics: ["sandbox", "vm"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-23T21:21:28Z"
lastCommitAt: "2026-12-22T12:35:43Z"
lastReleaseAt: "2026-11-10T10:56:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 56
maintainers: ["noeljackson"]
openGraphImageUrl: "https://opengraph.githubassets.com/c4d7ba15d8b75d145f4ce3c43c66a4e4d3832df47e7c79a634a28239aa9e3017/codewiresh/codewire"
discussionCount: 0
---

# Codewire

**A Linux VM for every developer and coding agent, in the cloud or on your own
machine, driven by one command line.**

Each environment is its own virtual machine with its own kernel. Your keys stay
outside it, what you start in it keeps running when you disconnect, and any
port in it can become a private HTTPS link.
Open source under AGPL-3.0-only.

[Documentation](https://codewire.sh/docs) ·
[Quickstart](https://codewire.sh/docs/quickstart) ·
[Request an account](https://codewire.sh/signup) ·
[Security](https://github.com/codewiresh/codewire/blob/HEAD/SECURITY.md)

## Install

```sh
curl -fsSL https://get.codewire.sh | sh
```

On Linux and macOS. The installer checks the download against its SHA-256 sum
and installs `cw`, which `cw upgrade` keeps current. With Homebrew:

```sh
brew trust codewiresh/codewire
brew install codewiresh/codewire/codewire
```

Homebrew keeps that one current with `brew upgrade codewire`. Nix and other
options are in [Install and sign in](https://codewire.sh/docs/install).
