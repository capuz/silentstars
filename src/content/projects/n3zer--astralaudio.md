---
repo: "n3zer/AstralAudio"
name: "AstralAudio"
description: "Open-source Windows 11 virtual audio mixer & router with an 8-cable kernel driver, lock-free Rust DSP engine, per-app routing, VST3/CLAP hosting, sidechain, and optional out-of-process VST3 isolation."
readmeQualityOk: true
url: "https://github.com/n3zer/AstralAudio"
language: "HTML"
languages: ["HTML", "Rust"]
languagePcts: [68, 20]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-21T09:10:45Z"
lastCommitAt: "2026-12-22T10:38:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 33
maintainers: ["n3zer"]
openGraphImageUrl: "https://opengraph.githubassets.com/a727f22c7211e3a4daef956bd3c39f90ed55a744e14f4679292e2cea2bfaa457/n3zer/AstralAudio"
---

# AstralAudio

AstralAudio is a Windows 11 virtual audio mixer and router with a kernel-mode virtual audio cable driver, lock-free real-time DSP engine, native VST3/CLAP plugin hosting, optional out-of-process VST3 isolation (`astral-vst-host.exe`), VST3 (`kAux`) and CLAP (`aux`) sidechain routing, and a user-space Virtual ASIO COM DLL bridge for DAWs. It is designed for routing desktop apps, microphones, and hardware devices through low-overhead virtual cables and FX chains—for example, mixing a mic and browser audio into a virtual microphone for Discord or streaming while keeping separate speaker or headphone monitoring.

> **Note**
>
> AstralAudio is currently under active development (`0.4.8`). The driver requires Windows test signing (`testsigning on`) and is intended for isolated Windows 11 x64 testing environments.
