---
repo: "ahmetozer/gosamba"
name: "gosamba"
description: "Nas server implementation in pure golang, supports ios, mac, andorid clients"
readmeQualityOk: true
url: "https://github.com/ahmetozer/gosamba"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["file-server", "golang", "nas", "samba", "smbd", "andorid", "ios", "linux", "macos"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-20T16:06:41Z"
lastCommitAt: "2026-12-27T10:37:44Z"
lastReleaseAt: "2026-09-16T09:54:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 46
maintainers: ["ahmetozer"]
openGraphImageUrl: "https://opengraph.githubassets.com/a659296ac9aa1c8a13a4da501165d33001db64cac2712b6aedfcc9ca0c88e1bc/ahmetozer/gosamba"
---

# gosamba

A small, dependency-light SMB file server written in pure Go.

`gosamba` speaks the SMB2/SMB3 protocol directly, so it ships as a single static
binary. It is designed to be easy to run on Linux for sharing a few directories
with macOS, Windows, and iOS clients over the network.

It also builds and runs natively on macOS (`darwin/amd64`, `darwin/arm64`).
Windows is not supported as a host platform. On macOS, binding `:445`
requires that the built-in SMB service (File Sharing / `smbd`) isn't already
holding the port — disable macOS File Sharing or run `gosamba` on an
alternate port with `-l`.

On macOS the change-notify watcher needs one file descriptor per watched
directory (and per file it watches for in-place edits), so the number of
watches is capped process-wide — roughly an eighth of `RLIMIT_NOFILE`,
clamped to 32–512. Past that cap, creates, deletes and renames are still
reported; only in-place modifications of the extra files are missed, and a
client recovers by re-enumerating the directory. Raise `ulimit -n` if you
watch very large trees and want the cap to scale with it.
