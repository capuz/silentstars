---
repo: "svetlyobg/Hardening"
name: "Hardening"
description: "PowerShell hardening and audit automation for Windows 11, Windows Server 2025, and legacy Windows 10 systems aligned with DISA STIGs and CIS Benchmarks."
originalDescription: "PowerShell hardening and audit automation for Windows 11, Windows Server 2025, and legacy Windows 10 systems aligned with DISA STIGs and CIS Benchmarks."
descriptionLang: "bg"
readmeQualityOk: true
url: "https://github.com/svetlyobg/Hardening"
homepage: "https://itproblems.work/"
language: "PowerShell"
languages: ["PowerShell"]
languagePcts: [88]
topics: ["cis-benchmark", "disa", "hardening", "nist", "stigs", "windows", "windows-10", "windows-desktop", "batch", "cmd"]
stars: 11
forks: 0
openIssues: 10
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2021-05-10T21:09:25Z"
lastCommitAt: "2026-12-15T17:00:02Z"
lastReleaseAt: "2026-12-10T16:32:36Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "legacy_hero"]
healthScore: 83
undervaluedScore: 59
maintainers: ["svetlyobg"]
openGraphImageUrl: "https://opengraph.githubassets.com/d1972513488c61678984f5088f41174b31d9451f2d714f2298d40292b55c0e38/svetlyobg/Hardening"
---

# Hardening

[Български](#български) · [English](#english) · 📖 [Wiki](https://github.com/svetlyobg/Hardening/wiki)

| Audit (EN / BG) | HTML Compliance Report (`-ReportDir`) |
|---|---|
|  |  |
| **Unified Review & Risk Preview (`-Review`)** | **Modular Audit (`-Modular`: Defender, Firewall, TPM, BitLocker)** |
|  |  |
| **Audit & Account Policies (`-Policy`)** | **STIG Catalog Version Check (`Get-StigUpdates.ps1`)** |
|  |  |

| Review Risk Summary (`High` / `Medium` / `Low`) | Multi-Baseline Audit Summary & `.json` / `.html` / `.cklb` Export |
|---|---|
|  |  |

---

## Български

PowerShell tools for auditing and hardening Windows systems against the official **DISA STIG** standards (**Windows 10/11**, **Windows Server 2016–2025**, browsers, Office, databases, and Entra ID) and **CIS Benchmarks**.

It does not require `gpedit` or `LGPO`, so it also works on **Windows Home** (it uses only the registry, `auditpol`, and `secedit`). The older folders (`MS Office`, `Windows Defender Antivirus`, `files`) are kept unchanged.
