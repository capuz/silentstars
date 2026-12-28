---
repo: "radix29/gossms"
name: "gossms"
description: "SQL Server Management Studio macOS, Linux, Windows"
readmeQualityOk: true
url: "https://github.com/radix29/gossms"
homepage: "https://github.com/radix29/gossms"
language: "Go"
languages: ["Go"]
languagePcts: [87]
topics: ["golang", "sqlserver", "ssms", "linux", "macos", "portable", "tui", "sql", "sql-server-management-studio"]
stars: 19
forks: 1
openIssues: 0
closedIssues: 8
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-06-25T20:46:07Z"
lastCommitAt: "2026-12-28T14:41:59Z"
lastReleaseAt: "2026-09-15T19:43:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 48
maintainers: ["radix29", "jovanpop-msft"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1280683033/1138f140-51bc-4042-ae1c-f9bd10a1357b"
discussionCount: 1
---

# goSSMS

goSSMS is a terminal-based SQL Server management application. It is distributed
as a single executable and does not require an installer, SQL client tools, or
separate database drivers.

## Installation

```bash
brew install radix29/tap/gossms          # macOS, Linux
winget install 9N8KB271SVXK --source msstore   # Windows (Microsoft Store)

# Debian/Ubuntu (amd64, arm64): add the signed APT repository once, then install
sudo install -d -m 0755 /etc/apt/keyrings
curl -fsSL https://radix29.github.io/apt/gossms.asc \
  | sudo tee /etc/apt/keyrings/gossms.asc > /dev/null
echo "deb [signed-by=/etc/apt/keyrings/gossms.asc] https://radix29.github.io/apt stable main" \
  | sudo tee /etc/apt/sources.list.d/gossms.list > /dev/null
sudo apt-get update && sudo apt-get install gossms
```

**Direct download:** Windows, Linux and macOS archives (amd64 and arm64) at
**https://github.com/radix29/gossms/releases/latest**. Extract and run
`./gossms` (`gossms.exe` on Windows). Binaries are not signed for SmartScreen or
Gatekeeper, so expect a warning on first run; `checksums.txt` is signed with
[cosign](https://github.com/sigstore/cosign) (verification steps in the wiki).
