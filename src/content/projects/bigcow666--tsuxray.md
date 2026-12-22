---
repo: "bigcow666/tsuxray"
name: "tsuxray"
description: "Android client supporting tsubasa tunnel and Xray cores"
originalDescription: "Android client supporting tsubasa tunnel and Xray cores"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/bigcow666/tsuxray"
language: "Go"
languages: ["Go"]
languagePcts: [72]
stars: 14
forks: 3
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-16T18:35:36Z"
lastCommitAt: "2026-12-22T08:54:44Z"
lastReleaseAt: "2026-12-19T13:45:48Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 70
undervaluedScore: 40
maintainers: ["bigcow666"]
openGraphImageUrl: "https://opengraph.githubassets.com/42e04ce86522ff804fab266d5afc18be09c232c1896317e190f24a1445594a1f/bigcow666/tsuxray"
---

# TsuXray

Android arm64 client: **tsubasa integrated TUN core + Xray regular nodes**.

Current version **0.1.9.16**. The bundled tunnel cores are tsubasa / yamabiko **301.01** (protocol generation 300, compatible with the 300.07/rc.3 server; older servers still connect, so no server upgrade is needed). Only the bundled cores are used. They update with the App, and external tunnel cores are no longer downloaded or read.

0.1.9.16 network recovery fixes: failures while offline don't count toward the give-up limit; the connection is rebuilt immediately when the network returns; a fully hung restart checks the physical network first; unbinding clears the underlying network; binding requires a verified network; and a single-app long-connection hang watchdog. The server does not need upgrading, and s.sh is unchanged.
