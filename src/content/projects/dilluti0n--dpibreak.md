---
repo: "dilluti0n/dpibreak"
name: "dpibreak"
description: "System-wide DPI circumvention with minimal configuration (Linux, Windows)"
readmeQualityOk: true
url: "https://github.com/dilluti0n/dpibreak"
homepage: "https://dilluti0n.com/dpibreak/"
language: "Rust"
languages: ["Rust"]
languagePcts: [74]
topics: ["netfilter-queue", "rust", "anticensorship", "deep-packet-inspection"]
stars: 158
forks: 11
openIssues: 12
closedIssues: 24
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2025-07-19T16:06:33Z"
lastCommitAt: "2026-12-09T17:11:44Z"
lastReleaseAt: "2026-01-16T10:27:31Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 85
undervaluedScore: 42
maintainers: ["dilluti0n", "siimsek", "MeowLuckly"]
openGraphImageUrl: "https://opengraph.githubassets.com/09613b8960b5c272cec23ac00685828d71df488dc770c44eb1a17701c2ad618d/dilluti0n/dpibreak"
discussionCount: 0
---

# <img src="https://dilluti0n.com/dpibreak/icon_origin.png" alt="" width=32> DPIBreak

DPIBreak allows you to access blocked HTTPS sites by manipulating a
tiny bit of outgoing packets.

The goal is to provide system-wide circumvention with the minimal
configuration interface.

All you have to do is just start the program, and it will start
working. If the bypass doesn't work, you can try applying other flags
like `-o 0,5 -a`.

Resource usage is minimal too. It uses [less
memory](https://github.com/dilluti0n/dpibreak/blob/HEAD/Documentation/benchmark.md) than the `sudo` you run it with.

```powershell
winget install dpibreak  # Windows
```

```sh
curl -fsSL https://raw.githubusercontent.com/dilluti0n/dpibreak/master/install.sh | sh   # Linux
```

Press `Win`+`R` and type `dpibreak` on Windows, `sudo dpibreak` on
Linux.  `dpibreak -h` for options.
