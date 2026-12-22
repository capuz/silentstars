---
repo: "standardbeagle/ps-bash"
name: "ps-bash"
description: "The lightest-weight bash for Windows coding agents. Write cross-platform bash scripts that run on Windows, Linux and macOS."
readmeQualityOk: true
url: "https://github.com/standardbeagle/ps-bash"
homepage: "https://standardbeagle.github.io/ps-bash/"
language: "C#"
languages: ["C#"]
languagePcts: [84]
topics: ["bash", "cli", "cross-platform", "devops", "linux", "macos", "pipeline", "powershell", "powershell-module", "shell"]
stars: 24
forks: 3
openIssues: 1
closedIssues: 7
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-04-03T04:59:40Z"
lastCommitAt: "2026-12-22T11:55:40Z"
lastReleaseAt: "2026-04-12T05:07:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 53
maintainers: ["andylbrummer", "VedaChen"]
openGraphImageUrl: "https://opengraph.githubassets.com/d34020173ff6b6ca4aa7348e1ddab8c5e068fbfbeb872e45234182320260a54f/standardbeagle/ps-bash"
---

# ps-bash

**Run bash scripts on Windows without WSL, Git Bash or Cygwin, and on Linux and macOS too. In PowerShell, the same commands return objects.**

ps-bash transpiles bash to PowerShell and runs it on a resident PowerShell host. It runs
whole scripts — functions, arrays, traps, `set -e`, `pipefail`, here-docs, process
substitution, background jobs — and implements the common Unix commands (`ls`, `grep`,
`sort`, `sed`, `awk`, `jq`, `find`, `tar`, …) as .NET cmdlets that accept GNU flags. In a
PowerShell session those commands return typed objects; at a terminal they print the text
GNU coreutils would.

**Documentation: [dev.standardbeagle.com/ps-bash](https://dev.standardbeagle.com/ps-bash/)** ·
[Changelog](https://github.com/standardbeagle/ps-bash/blob/HEAD/CHANGELOG.md) · [Known issues](https://dev.standardbeagle.com/ps-bash/reference/known-issues/)

## bash commands that return objects

On Windows, PowerShell already has `ls`, `cat` and `sort`, but they are aliases for `Get-ChildItem`,
`Get-Content` and `Sort-Object`, and they reject bash flags: `ls -l` and `sort -k5 -n` fail.
With the PsBash module imported, the bash spelling works and the result is still an object:
