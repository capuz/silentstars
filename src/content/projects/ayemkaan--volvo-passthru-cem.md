---
repo: "AyemKaan/volvo-passthru-cem"
name: "volvo-passthru-cem"
description: "Volvo PassThru CEM — Full 6-Tab Open-Source (GPL-3.0) Windows SAE J2534 Diagnostic, Telemetry, Factory CEM CarConfig & Multi-ECU RAM-SBL (CEM/CEML/DIM/ECM) Suite"
readmeQualityOk: true
url: "https://github.com/AyemKaan/volvo-passthru-cem"
homepage: "https://kaanyildirim.com/"
language: "C"
languages: ["C"]
languagePcts: [90]
topics: ["automotive-diagnostics", "can-bus", "dtc-scanner", "ecu", "j2534", "mongoosepro", "obd2", "passthru", "teensy", "telemetry"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-12-18T15:04:51Z"
lastCommitAt: "2026-12-31T11:25:58Z"
lastReleaseAt: "2026-12-29T22:43:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 47
maintainers: ["AyemKaan"]
openGraphImageUrl: "https://opengraph.githubassets.com/8c494db91c9d1a39209f82d66ce31cb081b13a69d7d112325d3bf09d2c2cd6d7/AyemKaan/volvo-passthru-cem"
---

# Volvo PassThru CEM (`v2.30.00`)

### Full 6-Tab Open-Source (GPL-3.0) Windows SAE J2534 Diagnostic, Telemetry, Factory CEM CarConfig & Multi-ECU RAM-SBL Read/Write Suite
**Lead Systems Engineer:** [Ayem Kaan Yildirim — Automotive Systems & Energy Storage Engineer](https://kaanyildirim.com/)  
**Zero Enterprise Runtime Overhead (`127.0.0.1:8090`) · Dual-Bus HS-CAN + MS-CAN · Volvo D2-on-CAN, ISO-TP & RAM-SBL (`CEM` / `CEML` / `DIM` / `ECM`)**

---

## 1. Executive Overview & System Architecture

**Volvo PassThru CEM** is a standalone native C++ diagnostic, telemetry, factory configuration, and ECU memory backup suite paired with a built-in **6-tab** browser dashboard (`http://127.0.0.1:8090`). Rather than relying on heavy database or virtualized enterprise stacks (SQL Server, IIS, or Java), a single self-contained Windows executable (`volvo_diag_server.exe`) directly arbitrates Windows **32-bit SAE J2534 PassThru** drivers, manages simultaneous **High-Speed CAN** and **Medium-Speed CAN** channels, enforces hardware write interlocks, and serves the built-in 6-tab web dashboard.
