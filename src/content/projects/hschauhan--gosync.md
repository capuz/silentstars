---
repo: "hschauhan/gosync"
name: "gosync"
description: "Google Drive client for FreeBSD and Linux, written in Rust"
readmeQualityOk: true
url: "https://github.com/hschauhan/gosync"
homepage: "https://hschauhan.github.io/gosync/"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 289
forks: 54
openIssues: 2
closedIssues: 59
watchers: 19
contributors: 3
recentReleases: 2
createdAt: "2015-12-04T09:51:14Z"
lastCommitAt: "2026-12-28T13:54:07Z"
lastReleaseAt: "2026-12-27T17:39:16Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 99
undervaluedScore: 39
maintainers: ["hschauhan"]
openGraphImageUrl: "https://opengraph.githubassets.com/4524dbd0d6d622eef46d7f5020bf472cd37e0a151a76fc18533b3605842982b0/hschauhan/gosync"
---

# GoSync

**Google Drive on your computer, for FreeBSD and Linux.** Free software, with a
window, a tray icon, and a mode for servers without a screen.

- **Both ways, or download only.** Download only never changes anything on Drive.
- **You choose the folders,** down to single subfolders.
- **Several files at once,** 1 to 10, with speed limits for down and up.
- **Goes on where it stopped** after a restart or a lost connection.
- **Checks every file** against Drive's checksum, in both directions.
- **Asks before it does harm:** a large deletion waits for your answer, and
  deleted files go to the trash.
- **Works without a window,** for example over ssh on a server.

**This is an early version (1.0 alpha).** It has synced a large real Drive with
tens of thousands of files, but hardly anybody has tried it yet. So please start
with "Download only", and [report](https://github.com/hschauhan/gosync/issues)
what goes wrong. There is [no warranty](#no-warranty-and-license).
