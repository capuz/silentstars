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
stars: 14
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-05T09:41:51Z"
lastCommitAt: "2026-12-16T09:06:23Z"
lastReleaseAt: "2026-12-05T12:24:38Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 57
maintainers: ["qivarnq3g", "BaThanhHuynh", "hzjanuary"]
openGraphImageUrl: "https://opengraph.githubassets.com/979f6579f4c52dec2067f338486eefaab01aaa6811fb0de45cf204c2852a2468/qivarnq3g/gonavo"
---

Find and open any app, file or folder on Windows in a few keystrokes.<br>
  A fast keyboard launcher with a live NTFS file index, written in Rust.

Press `Alt+Space` anywhere in Windows, type a few letters and press `Enter`. Gonavo searches your installed apps, every file and folder on your NTFS drives, your browser bookmarks and Windows settings from one box, and answers most searches in a few milliseconds.

## Highlights

- Instant file search on every NTFS drive. A small Windows service reads the NTFS Master File Table directly and follows the USN change journal, so new, renamed and deleted files show up within a fraction of a second, with no slow rescans.
- Forgiving search. Initials and fragments work (`vsc` finds Visual Studio Code, `ae` finds Adobe After Effects), accents are optional (`bao cao` finds "Báo cáo"), a dotted extension filters by file type (`report .pdf`), and Gonavo remembers which result you chose for each search.
- One box for everyday tasks. Calculate, convert units and number bases, open websites and folders, search YouTube, Google Maps, Wikipedia or GitHub, lock or restart the PC, and search inside documents.
- Works from the terminal.
