---
repo: "sqmrak/yoko"
name: "yoko"
description: "chromium port for ios 5+"
readmeQualityOk: true
url: "https://github.com/sqmrak/yoko"
language: "Objective-C++"
languages: ["Objective-C++", "C"]
languagePcts: [47, 22]
stars: 34
forks: 1
openIssues: 4
closedIssues: 9
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-24T15:36:23Z"
lastCommitAt: "2026-12-29T17:07:22Z"
lastReleaseAt: "2026-12-28T05:47:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 42
maintainers: ["sqmrak"]
openGraphImageUrl: "https://opengraph.githubassets.com/693b1f18e009a9d40127d9ed3762884c5a1eb896b981f4455af77ff7d7499923/sqmrak/yoko"
---

# yoko

a native browser for ios 5 and later. the page runs on the phone. Chromium
150.0.7871.222 loads it, Blink lays it out, V8 runs the scripts and UIKit
draws the browser around it.

## which build

| target | package | architecture |
| --- | --- | --- |
| `yoko-armv7` | deb | armv7, ios 5 to 10 |
| `yoko-arm64` | deb | arm64, ios 7 and later |
| `yoko-armv7-ipa` | ipa | armv7 |
| `yoko-arm64-ipa` | ipa | arm64 |
| `ipa` | universal ipa | armv7 and arm64 |
| `ipa-filza` | interpreter ipa | armv7 and arm64 |
| `ipa-trollstore` | ipa | arm64 |

standalone builds except Filza probe executable memory at startup unless JIT is
disabled. Filza always uses the interpreter. see [packages](https://github.com/sqmrak/yoko/blob/HEAD/docs/packages.md)
for signing, installation paths and the checks before packaging.
