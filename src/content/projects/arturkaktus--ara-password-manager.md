---
repo: "ArturKaktus/Ara-password-manager"
name: "Ara-password-manager"
description: "Ara Password Manager — a password manager with the Crypto Kakadu hardware device."
originalDescription: "Ara Password Manager — менеджер паролей с аппаратным устройством Crypto Kakadu."
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/ArturKaktus/Ara-password-manager"
language: "Rust"
languages: ["Rust", "C#"]
languagePcts: [55, 42]
topics: ["avalonia", "csharp", "hardware", "password-manager", "rust", "security", "crypto-kakadu"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 11
watchers: 4
contributors: 2
recentReleases: 1
createdAt: "2023-10-22T14:27:18Z"
lastCommitAt: "2026-12-25T18:38:12Z"
lastReleaseAt: "2026-12-25T18:41:58Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 41
maintainers: ["ArturKaktus"]
openGraphImageUrl: "https://opengraph.githubassets.com/7e044b4696f7e1e0ca97a1c7419d4c05935728f6c8e3baa6180d80fd582509c7/ArturKaktus/Ara-password-manager"
---

A password manager with support for the “Crypto Kakadu” hardware device.
Stores entries in an encrypted `.kkd` file.

## Technologies

- **Rust** — core: storage, encryption (AES-256), password generator, device driver (COM port, 115200 8N1)
- **C# / .NET + Avalonia** — cross-platform interface
- The core and UI communicate via an isolated bridge process (JSON-RPC) — passwords never enter the interface's memory

## Building from source

Requires the Rust toolchain and .NET SDK:

```powershell
.\scripts\build.ps1          # full build
.\installer\build.ps1        # + installer (Inno Setup)
```
