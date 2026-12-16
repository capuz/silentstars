---
repo: "alondero/kirbysdreamcourse-recomp"
name: "kirbysdreamcourse-recomp"
description: "Feature-enhanced static Recompilation of Kirby's Dream Course, made with SNESRecomp"
readmeQualityOk: true
url: "https://github.com/alondero/kirbysdreamcourse-recomp"
language: "C"
languages: ["C", "Python"]
languagePcts: [66, 26]
topics: ["kirby", "snes", "snesrecomp"]
stars: 6
forks: 0
openIssues: 38
closedIssues: 22
watchers: 1
contributors: 1
recentReleases: 7
createdAt: "2026-10-30T08:20:35Z"
lastCommitAt: "2026-12-16T01:01:49Z"
lastReleaseAt: "2026-12-08T13:02:21Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 87
undervaluedScore: 51
maintainers: ["alondero"]
openGraphImageUrl: "https://opengraph.githubassets.com/c0fc7fecc64e24ce07241783ac4a6e2f47f21fedf16a31efb6fd8cd740939a9e/alondero/kirbysdreamcourse-recomp"
---

# Kirby's Dream Course: Recompiled

Kirby's Dream Course: Recompiled is a native recompilation of the Super Nintendo
Games *Kirby's Dream Course* (USA) and *Kirby Bowl* (Japan), built with
[SNESRecomp](https://github.com/RetroPortingToolKit/snesrecomp). It is still in
development. Pre-release Windows, Linux and Android builds are provided; you
supply your own ROM, and binary packages contain only the compiled program,
runtime dependencies and notices.

The launcher verifies the SHA-256 of either supported headerless image.

## Supported game copy

| Edition | Bytes | CRC32 | SHA-256 |
| --- | ---: | ---: | --- |
| Kirby's Dream Course (USA) | 1,048,576 | `df8153d9` | `0f984dc5fe8293f75e3b8fad98b0cb564706d9b1e3902b56415aa399c2d4df2b` |
| Kirby Bowl (Japan) | 1,310,720 | `2a24fc9b` | `6c59767463e3d210dc24b5b341cc13b4972b07cec6ba70863b9a5c0af3b3b40a` |

Accepted ROM file extensions are `.sfc` and `.smc`; the image itself must be a
headerless copy matching one row exactly. Copier headers and other regions are
rejected before gameplay starts.

Feature and status summary:
