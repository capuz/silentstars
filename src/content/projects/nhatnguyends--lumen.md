---
repo: "nhatnguyends/Lumen"
name: "Lumen"
description: "Windows 11 widgets that can be fused"
readmeQualityOk: true
url: "https://github.com/nhatnguyends/Lumen"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 76
forks: 7
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-11T05:22:21Z"
lastCommitAt: "2026-12-27T12:47:25Z"
lastReleaseAt: "2026-11-22T01:46:35Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 88
undervaluedScore: 34
maintainers: ["nhatnguyends"]
openGraphImageUrl: "https://opengraph.githubassets.com/e928d51e5492b21de819a74b8e287ccfd4cfde9f535fa131f5bc273f83bc96f6/nhatnguyends/Lumen"
---

# Lumen portable

Extract the entire ZIP to a writable folder, then double-click Lumen.exe.
No Python, Rust, Visual Studio or Node installation is needed. Music playback
runs natively in Rust and requires installed Chrome or Edge and internet access.
Other widgets do not require a browser.

Target: Windows 10/11 x64. ARM64 native and 32-bit builds are not provided.
This build has not yet been certified on a clean Windows VM or other PCs.

Keep the full folder together. User data is stored in config/ next to Lumen.exe.
Use a folder you can write to, such as Downloads or your user tools folder,
not Program Files. Settings enable Start with Windows by default; you can turn
it off. Moving the folder requires launching Lumen once to refresh that entry.

General Settings > Updates checks official GitHub Releases. Download update
then Restart and apply update. Settings, notes, browser profile and geometry
are preserved. All six native widget implementations update with the app.
Independent downloadable native plugins are not implemented yet.

The package is not code-signed. Windows may show an unknown-publisher warning.
