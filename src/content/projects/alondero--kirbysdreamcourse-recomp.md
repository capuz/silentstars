---
repo: "alondero/kirbysdreamcourse-recomp"
name: "kirbysdreamcourse-recomp"
description: "Feature-enhanced static Recompilation of Kirby's Dream Course, made with SNESRecomp"
readmeQualityOk: true
url: "https://github.com/alondero/kirbysdreamcourse-recomp"
language: "C"
languages: ["C"]
languagePcts: [83]
topics: ["kirby", "snes", "snesrecomp"]
stars: 6
forks: 0
openIssues: 59
closedIssues: 43
watchers: 1
contributors: 2
recentReleases: 8
createdAt: "2026-10-30T08:20:35Z"
lastCommitAt: "2027-01-01T11:41:14Z"
lastReleaseAt: "2026-12-28T15:57:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 88
undervaluedScore: 52
maintainers: ["alondero"]
openGraphImageUrl: "https://opengraph.githubassets.com/c0fc7fecc64e24ce07241783ac4a6e2f47f21fedf16a31efb6fd8cd740939a9e/alondero/kirbysdreamcourse-recomp"
---

# Kirby's Dream Course: Recompiled

Kirby's Dream Course: Recompiled is a native recompilation of the Super Nintendo
Games *Kirby's Dream Course* (USA) and *Kirby Bowl* (Japan), built with
[SNESRecomp](https://github.com/RetroPortingToolKit/snesrecomp). Windows, Linux
and Android builds are available for the full release; you supply your own ROM,
and binary packages contain only the compiled program, runtime dependencies and
notices.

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
