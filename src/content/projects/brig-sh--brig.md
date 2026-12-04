---
repo: "brig-sh/brig"
name: "brig"
description: "Brig: run coding agents in a microVM sandbox - the Go cli (brig) and session daemon (brigd)"
readmeQualityOk: true
url: "https://github.com/brig-sh/brig"
homepage: "https://brig.sh"
language: "Go"
languages: ["Go"]
languagePcts: [95]
topics: ["agentic-ai", "microvm", "sandboxing"]
stars: 290
forks: 31
openIssues: 198
closedIssues: 146
watchers: 1
contributors: 21
recentReleases: 0
createdAt: "2026-08-12T11:28:24Z"
lastCommitAt: "2026-12-04T20:29:44Z"
lastReleaseAt: "2026-08-28T16:30:36Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 87
undervaluedScore: 24
maintainers: ["ananos", "pmoust", "asapranidis"]
openGraphImageUrl: "https://opengraph.githubassets.com/601619309619f75ebe58b1a6f078b035e317a6ead1d07e48eb035932128c7056/brig-sh/brig"
discussionCount: 2
---

**Brig runs a coding agent, such as Claude Code, inside a microVM on your own
machine.**

The agent gets a kernel and a home directory of its own, and works on the
one project you name. It does not see the rest of your disk, your keychain or
your SSH agent. So you can let it work without approving each command, and
the only host files it can change are that project and its own home.

## Install

| Host | Supported |
| --- | --- |
| Mac, Apple silicon, macOS 15 or newer | Yes |
| Mac, Apple silicon, macOS 14 | Yes, with `BRIG_HYPERVISOR=vz BRIG_NETWORK=shared` set for each run |
| Intel Mac | No |
| Linux, x86-64 or arm64, with KVM | Yes |

On macOS, install with [Homebrew](https://brew.sh):

```bash
brew tap brig-sh/brig
brew trust brig-sh/brig
brew install --cask brig
```

On Linux, install Brig and its runtime for the whole machine. This needs
root:

```bash
curl -fsSL https://raw.githubusercontent.com/brig-sh/brig/main/install.sh | sudo sh
```
