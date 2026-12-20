---
repo: "Masorubka1/iscsi-client-rs"
name: "iscsi-client-rs"
description: "iscsi initiator based on rfc7143 && rfc3720. For windows/linux/Mac OS"
readmeQualityOk: true
url: "https://github.com/Masorubka1/iscsi-client-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["iscsi", "rust", "iscsi-initiator", "embedded", "storage"]
stars: 34
forks: 4
openIssues: 2
closedIssues: 60
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2025-07-19T17:28:23Z"
lastCommitAt: "2026-12-20T14:55:18Z"
lastReleaseAt: "2026-12-19T15:30:51Z"
status: "thriving"
tags: []
healthScore: 94
undervaluedScore: 57
maintainers: ["dependabot[bot]", "Masorubka1"]
openGraphImageUrl: "https://opengraph.githubassets.com/f5cdc9c4a95978d17a536101ccb25a0500e27b2f4a1c0552c2427fce79c58f05/Masorubka1/iscsi-client-rs"
---

# iscsi-client-rs

Pure-Rust iSCSI initiator library for TCP targets. It builds/parses PDUs, performs login, and runs SCSI commands asynchronously.

> Status: tested in CI against `tgt`, `LIO/targetcli`, and `TrueNAS SCALE`.

## What is here

* Plain login, CHAP and Mutual CHAP
* Pool-based session/connection management
* State machines for login, NOP, READ, WRITE, TUR, MODE SENSE, REPORT LUNS, REQUEST SENSE, INQUIRY, logout
* CRC32C header/data digests
* Multi-connection sessions and connection recovery
* No C dependencies

## Important

All SCSI I/O must go through `Pool::execute_with_ctx(...)`. The raw
`ClientConnection` send/receive methods are internal because the pool owns:

* `ITT`, `CmdSN`, `ExpStatSN`
* per-ITT response channels
* unsolicited `NOP-In` auto-replies
* graceful shutdown and poisoned-connection recovery

`runtime.ResponseQueueCapacity` controls the buffered response PDUs per
in-flight command. `runtime.MaxConnectionRecoveryAttempts` controls retries
after a poisoned connection fails; `0` disables retries. Both are required.
