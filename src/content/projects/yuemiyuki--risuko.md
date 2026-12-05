---
repo: "YueMiyuki/Risuko"
name: "Risuko"
description: "A full-featured download manager."
readmeQualityOk: true
url: "https://github.com/YueMiyuki/Risuko"
homepage: "https://risuko.app"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["aria2", "bittorent", "downloader", "p2p", "rust", "files", "ftp", "https"]
stars: 130
forks: 6
openIssues: 1
closedIssues: 63
watchers: 7
contributors: 71
recentReleases: 0
createdAt: "2026-03-16T02:25:28Z"
lastCommitAt: "2026-12-05T19:44:02Z"
lastReleaseAt: "2026-04-16T02:55:36Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 99
undervaluedScore: 38
maintainers: ["YueMiyuki", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8fa02c68c1996ffc5b549819c7e4bc8ccd083345a6d94ec2b6ae043c125ab210/YueMiyuki/Risuko"
fundingLinks: ["GITHUB:https://github.com/YueMiyuki", "KO_FI:https://ko-fi.com/yuemiyuki", "BUY_ME_A_COFFEE:https://buymeacoffee.com/yuemiyuki", "THANKS_DEV:https://thanks.dev/u/gh/yuemiyuki"]
discussionCount: 0
---

# Risuko

## A full-featured download manager

English | [简体中文](https://github.com/YueMiyuki/Risuko/blob/HEAD/README-CN.md)

Risuko is a full-featured download manager that supports downloading HTTP, FTP, BitTorrent, Magnet, etc.

Risuko has a clean and easy to use interface. I hope you will like it 👻.

✈️ [Official Website](https://risuko.app)

## 💽 Installation

### Github release
Download from [GitHub Releases](https://github.com/YueMiyuki/Risuko/releases) and install it. On Debian, Ubuntu and Fedora, install from the APT / DNF repos below instead.

From v1.3.0 on, every download on the release page comes with a `.sha256` file. Earlier releases have one only for the Windows installers and portable builds and the Linux AppImages. To check a download, put both files in the same folder and run:
```
# Linux
shasum -a 256 -c Risuko_<version>_linux_x64.AppImage.sha256

# macOS, Apple silicon (for an Intel Mac, replace arm64 with x64)
shasum -a 256 -c Risuko_<version>_darwin_arm64.dmg.sha256

# Windows (PowerShell): compare this with the hash in the .sha256 file
Get-FileHash .\Risuko_<version>_win32_x64.setup.exe -Algorithm SHA256
```
