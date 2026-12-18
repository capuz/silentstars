---
repo: "open-nt/Nt6"
name: "Nt6"
description: "A small, MIT-licensed, clean-room implementation of the Qt 6 API in C++17"
readmeQualityOk: true
url: "https://github.com/open-nt/Nt6"
homepage: "https://open-nt.github.io/Nt6/"
language: "C++"
languages: ["C++"]
languagePcts: [96]
topics: ["application-framework", "clean-room", "cmake", "cplusplus", "cpp", "cpp17", "dbus", "event-loop", "framework", "gui"]
stars: 6
forks: 0
openIssues: 12
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-07T05:22:05Z"
lastCommitAt: "2026-12-18T22:19:09Z"
lastReleaseAt: "2026-11-26T08:06:14Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 79
undervaluedScore: 50
maintainers: ["ross-newman", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1449054311/87130e7d-036f-47db-ab10-c854c02e6102"
discussionCount: 0
---

# Nt ("Nut")

**Write Qt. Ship MIT.** Nt is a small, MIT-licensed, clean-room implementation of the Qt 6 API in C++17. It keeps Qt's class names and headers (`QObject`, `<QtCore/QTimer>`, `QHttpServer`), so code written for Qt compiles against Nt, and it links statically by default.

- **MIT, all the way down.** The libraries and the tools (`ntmoc`, `ntrcc`, `ntuic`, `ntprotobufgen`, `ndoc`, `ntgltfview`, `ntdesigner`, `ntlinguist` and the Linguist tools) are MIT licensed, so you can link Nt statically into any program, open or closed. The exceptions are optional icon libraries that keep the licenses of their icons, each a package of its own that nothing else in Nt uses: [Nt Material Symbols](#material-symbols-not-mit) (Apache 2.0), Nt Brand Icons (CC0; the logos are trademarks of their owners), Nt Font Awesome (SIL OFL 1.1 and CC BY 4.0) and Nt Icon Packs (ISC, Apache 2.0, MIT and CC BY 4.0). Nt Flags draws flags that are in the public domain (Oman's is under the Open Government Licence - Oman), and about 240 Nt Icons follow Lucide's strokes (ISC); see `third_party/` and `assets/icons/NOTICE.md`.
