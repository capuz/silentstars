---
repo: "NitricAcidDev/Omega-VI"
name: "Omega-VI"
description: "An attempt at running GTA VI on PC"
readmeQualityOk: true
url: "https://github.com/NitricAcidDev/Omega-VI"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 112
recentReleases: 0
createdAt: "2026-11-24T16:48:14Z"
lastCommitAt: "2026-12-02T00:00:12Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 43
maintainers: ["NitricAcidDev", "fornorharry", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/dc2cf5775171482da655715403f8743ce3b382057371db19652e79cc02ce4f63/NitricAcidDev/Omega-VI"
---

# Omega VI

## Run Omega VI on Windows

Omega VI targets NVIDIA GeForce RTX 50 Series. The RTX 5060 Ti 16 GB is the local Windows test card. To build, install Git, Rust via rustup, Visual Studio Build Tools with **Desktop development with C++** and a Windows SDK, and the .NET 10 SDK. Run these commands in PowerShell:

```powershell
git clone --branch Main https://github.com/NitricAcidDev/Omega-VI.git Omega
Set-Location Omega
.\Build-Victory.ps1 -Diagnostics
Start-Process '.\Omega VI Launcher.lnk'
```

In Omega VI Launcher, browse to your own complete Xbox game folder and select **Launch game**. The default profile is Series S at 1080p with ray tracing off. F3 toggles the performance overlay in a diagnostics build. Alt+Enter toggles borderless fullscreen. Windows x64, an AVX2 CPU, and a Direct3D 12 GPU with shader model 6.6 and mesh shader support are required.
