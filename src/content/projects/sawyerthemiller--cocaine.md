---
repo: "sawyerthemiller/cocaine"
name: "cocaine"
description: "Makes your Apple Silicon mac capable of running any MacOS software ever released..."
readmeQualityOk: true
url: "https://github.com/sawyerthemiller/cocaine"
language: "C++"
languages: ["C++"]
languagePcts: [66]
stars: 24
forks: 3
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 4
recentReleases: 6
createdAt: "2026-11-18T21:38:43Z"
lastCommitAt: "2026-12-16T01:03:22Z"
lastReleaseAt: "2026-12-13T19:49:58Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 50
maintainers: ["sawyerthemiller", "kfkaplan"]
openGraphImageUrl: "https://opengraph.githubassets.com/288dd614b28ace1d4ea7c938cdfde2296894d1dc0eac14f7095c2872ffacf065/sawyerthemiller/cocaine"
---

Runs old Mac programs on Apple Silicon Macs - PowerPC apps - the kind Rosetta 1
used to run - and 32 bit Intel apps (the kind macOS dropped in Catalina)

IT IS NOT a virtual machine, and there's no old system to boot... Cocaine loads
the program into an ordinary Mac process, translates its old CPU's code to
ARM64 as it goes, runs Apple's own Mac OS X 10.5 Leopard libraries and system
daemons alongside it, and answers their requests to the old kernel itself.
The guest system's screen appears in a window on your Mac.
