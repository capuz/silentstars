---
repo: "tianxingdao/dsh-shell-switch"
name: "dsh-shell-switch"
description: "Choose which local shell runs DSH shell commands (Niubash, Git Bash、MSYS2、pwsh、powershell、WSL ) and add a Shell selector page to Settings."
originalDescription: "Choose which local shell runs DSH shell commands (Niubash, Git Bash、MSYS2、pwsh、powershell、WSL ) and add a Shell selector page to Settings."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/tianxingdao/dsh-shell-switch"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["bash", "cordis", "deepseek-harness", "dsh", "dsh-plugin", "git-bash", "msys2", "niubash", "shell", "windows"]
stars: 10
forks: 2
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 9
createdAt: "2026-10-26T09:56:40Z"
lastCommitAt: "2026-12-22T12:59:29Z"
lastReleaseAt: "2026-12-18T11:32:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 57
maintainers: ["tianxingdao", "wszhoho"]
openGraphImageUrl: "https://opengraph.githubassets.com/c79570af4326f377e0acac1ffe1099459144cb85c70da68e3ff3806ef2851190/tianxingdao/dsh-shell-switch"
---

# dsh-shell-switch


[English](https://github.com/tianxingdao/dsh-shell-switch/blob/HEAD/README.en.md) | Simplified Chinese

> Swap DeepSeek Harness (DSH) to a shell of your choice (built-in Niubash, Git Bash, MSYS2, Cygwin, WSL, PowerShell, etc.). Pick one in Settings and it takes effect on the next command. It includes [Niubash](https://github.com/unixwin/niubash), which works out of the box on Windows and can be installed, upgraded, and rolled back online. It also provides **persistent background tasks**: they keep running after the tool call ends, and you can manage them in the DSH official session panel or the optional sidebar `dsh-better-sidebar`.

## Screenshots

**Settings → Shell selector**: a dropdown lists the shells on this machine, grouped as "built-in bash / usable for bash / PowerShell family / detected but not selectable," and shows the version and path.



**Built-in Niubash**: works out of the box on Windows. Supports checking for updates online, upgrading, rolling back to the previous version, and removing.
