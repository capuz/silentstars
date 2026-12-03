---
repo: "Ganatra-Ruchir/ransomware-canary-detector"
name: "ransomware-canary-detector"
description: "A Python-based defensive cybersecurity tool that detects potential ransomware activity by monitoring sensitive folders and alerting when canary files are accessed, modified, or deleted. Early-warning ransomware detection tool that monitors sensitive folders using canary files and alerts when they're accessed, modified, or deleted."
readmeQualityOk: true
url: "https://github.com/Ganatra-Ruchir/ransomware-canary-detector"
language: "C#"
languages: ["C#"]
languagePcts: [95]
topics: ["cybersecurity", "defense", "detection", "python", "ransomware"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-06-21T13:42:12Z"
lastCommitAt: "2026-12-03T02:55:26Z"
lastReleaseAt: "2025-06-21T17:01:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 51
maintainers: ["Ganatra-Ruchir"]
openGraphImageUrl: "https://opengraph.githubassets.com/b7ca128666b50c11aca2b94c0d834384c39dca740138f43a1247b0c7e1d0aa5a/Ganatra-Ruchir/ransomware-canary-detector"
---

# Sentinel PC

**A local Windows device-intelligence workspace, evolving from Ransomware Canary Detector.**

Understand what runs on your PC, what is installed, which TCP connections are visible and what changed since a session baseline. The development preview uses read-only observation by default, with opt-in single-file polling and explicitly confirmed new-file copies. It includes an on-demand Windows antimalware provider review, but is not an independent antivirus or continuous protection product.

## Try it on Windows

Requires the .NET 10 SDK for development. From the repository root:

```powershell
dotnet run --project Sentinel.Desktop
dotnet run --project Sentinel.Tests -c Release
```

Windows CI builds a self-contained x64 preview and a single per-user `SentinelPC-Setup.exe` with an installation wizard, shortcuts and tracked uninstall. Both are unsigned development artifacts, not trusted releases. See [Windows distribution](https://github.com/Ganatra-Ruchir/ransomware-canary-detector/blob/HEAD/installer/README.md) for build, lifecycle tests, opt-in release checks and publisher signing requirements. Do not disable Windows security to run them.
