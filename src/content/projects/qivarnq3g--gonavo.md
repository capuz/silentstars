---
repo: "qivarnq3g/gonavo"
name: "gonavo"
description: "Fast Windows 11 NTFS file indexer and keyboard launcher written in Rust"
readmeQualityOk: true
url: "https://github.com/qivarnq3g/gonavo"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["direct2d", "launcher", "ntfs", "rust", "search", "windows"]
stars: 22
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-05T09:41:51Z"
lastCommitAt: "2026-12-17T05:27:37Z"
lastReleaseAt: "2026-12-05T12:24:38Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 52
maintainers: ["qivarnq3g", "BaThanhHuynh", "hzjanuary"]
openGraphImageUrl: "https://opengraph.githubassets.com/f8a8a72858b53dff1cbe3b094a1984b6e2e15e18e1c490966f9fa40acb55fc4a/qivarnq3g/gonavo"
---

Find and open any app, file or folder on Windows in a few keystrokes.<br>
  A fast keyboard launcher with a live NTFS file index, written in Rust.

Press `Alt+Space` anywhere in Windows, type a few letters and press `Enter`. Gonavo searches your installed apps, every file and folder on your NTFS drives, your browser bookmarks and Windows settings from one box, and answers most searches in a few milliseconds.

## Highlights

- Instant file search on every NTFS drive. A small Windows service reads the NTFS Master File Table directly and follows the USN change journal, so new, renamed and deleted files show up within a fraction of a second, with no slow rescans.
- Forgiving search. Initials and fragments work (`vsc` finds Visual Studio Code, `ae` finds Adobe After Effects), accents are optional (`bao cao` finds "Báo cáo"), a dotted extension filters by file type (`report .pdf`), and Gonavo remembers which result you chose for each search.
- One box for everyday tasks.
