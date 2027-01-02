---
repo: "superlab-by-supbrt/jolitz"
name: "jolitz"
description: "AI-assisted system administration with safety guardrails for Linux, BSD, AIX and macOS. A fork of heinzel."
readmeQualityOk: true
url: "https://github.com/superlab-by-supbrt/jolitz"
homepage: "https://jolitz.superlab.rocks"
language: "Go"
languages: ["Go", "Shell"]
languagePcts: [43, 41]
topics: ["aix", "claude-code", "devops", "freebsd", "linux", "opencode", "self-hosted", "ssh", "sysadmin"]
stars: 25
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-10-28T13:06:17Z"
lastCommitAt: "2027-01-02T10:43:03Z"
lastReleaseAt: "2027-01-02T10:44:48Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 45
maintainers: ["wintermeyer", "superentwickler", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/880027e0a3367405b642b9f6acd6a53ad7b360727b2e136cc903c4a5dc6d7b55/superlab-by-supbrt/jolitz"
---

# jolitz

An AI at the keyboard of your servers, with a sysadmin's
habits: it looks before it touches, backs up before it edits,
knows the way back before it changes anything, and does
nothing without your OK.

A rule set for [Claude Code](https://docs.anthropic.com/en/docs/claude-code)
or [OpenCode](https://opencode.ai). Linux, FreeBSD, NetBSD,
OpenBSD, AIX and macOS, over SSH or on the local machine. MIT,
every feature included, no paid edition.

**Website:** https://jolitz.superlab.rocks

jolitz runs commands, often as root, on production servers.
It comes without warranty ([LICENSE](https://github.com/superlab-by-supbrt/jolitz/blob/HEAD/LICENSE)). You read every
command before it runs; the rules reduce the damage a mistake
can do, they do not rule it out.

## Start

You need Claude Code 2.1.295 or newer (or OpenCode), `jq`, and
an SSH key without a passphrase for your servers.

```
git clone https://github.com/superlab-by-supbrt/jolitz.git
cd jolitz
claude
```

Then just say what you want:

```
❯ How full are the disks on web1.example.com?
```
