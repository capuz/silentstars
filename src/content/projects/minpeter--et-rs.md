---
repo: "minpeter/et.rs"
name: "et.rs"
description: "Single telemetry-free EternalTerminal (Rust port)"
readmeQualityOk: true
url: "https://github.com/minpeter/et.rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
stars: 22
forks: 2
openIssues: 1
closedIssues: 20
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-07-25T03:55:49Z"
lastCommitAt: "2026-12-29T15:44:51Z"
lastReleaseAt: "2026-07-29T02:57:21Z"
status: "thriving"
tags: []
healthScore: 96
undervaluedScore: 44
maintainers: ["minpeter", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f65b2c402b655d16022bfc4f396e6e9084ccb3b677e45de7c796da26db28def5/minpeter/et.rs"
---

# et.rs

A Rust port of [Eternal Terminal](https://github.com/MisterTea/EternalTerminal) — a remote shell that
automatically reconnects without interrupting the session.

Wire-compatible with upstream protocol version 6: an et.rs client can talk to a C++ `etserver`, and a
C++ `et` client can talk to an et.rs server, in both terminal and port-forwarding modes. On the server
host, `etserver` and `etterminal` can also come from different implementations.
How we track upstream (Rust rewrite, not a C++ git fork): [docs/upstream-factory.md](https://github.com/minpeter/et.rs/blob/HEAD/docs/upstream-factory.md).

Windows is a first-class target. Upstream has no native server there, so hosting a session on
Windows meant running the POSIX server inside WSL and landing in a WSL shell. et.rs runs the server
and the per-session terminal natively on Windows using ConPTY, so `et` gives you a real `cmd.exe` or
PowerShell — no WSL involved.
