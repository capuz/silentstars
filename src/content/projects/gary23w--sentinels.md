---
repo: "gary23w/sentinels"
name: "sentinels"
description: "Neuron based host intrusion detection and response for Linux, macOS and Windows. Ends a break-in while it is still starting, spots AI agents running commands at machine pace, and tells you why."
readmeQualityOk: true
url: "https://github.com/gary23w/sentinels"
homepage: "https://gary23w.github.io/sentinels/"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [60, 25]
topics: ["ai-security", "endpoint-security", "host-intrusion-detection", "incident-response", "malware-defense", "rust", "ai-agents", "blue-team", "edr", "hids"]
stars: 18
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-15T14:50:40Z"
lastCommitAt: "2026-12-28T16:14:35Z"
lastReleaseAt: "2026-11-18T11:18:47Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 52
maintainers: ["gary23w"]
openGraphImageUrl: "https://opengraph.githubassets.com/050fae8e77a438aacd15cdc2331b2da03bd5898a13dc97cca749e568ba75d0a2/gary23w/sentinels"
---

# sentinels

A guard for your servers and workstations that ends a break-in while it is still starting.

Most security tools watch an attack happen and then send you an alert about it. By the time you read the alert, the attacker has settled in.

`garrett`, the sentinel in this repo, works the other way round. It sits on the machine, sees your web server start a shell that downloads a script, and ends that shell before the script runs. Then it tells you what it did and why.

It also knows how an AI agent works once it gets in: commands at machine pace, retries with small changes, sub-agents repeating each other. When a web server or a document starts running commands at machine pace, garrett ends it. [How it spots one](https://gary23w.github.io/sentinels/ai-attacks.html).

It is one program file. You don't need an account, a cloud console or a kernel module. It runs on Linux, macOS and Windows.

## Setup

One line per machine. No account, no sign-up, nothing to configure.

### One computer

Linux or macOS, in a terminal:

```sh
curl -fsSL https://gary23w.github.io/sentinels/install.sh | sudo sh
```

Windows, in PowerShell opened with "Run as administrator":
