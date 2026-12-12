---
repo: "rimeinn/rime-mkm"
name: "rime-mkm"
description: "moran, kagiroi and mungyeong, a set of CJK rime input schemas"
originalDescription: "moran, kagiroi and mungyeong, a set of CJK rime input schemas"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/rimeinn/rime-mkm"
language: "Python"
languages: ["Python", "Lua"]
languagePcts: [63, 33]
topics: ["cjk", "input-method", "rime"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-01-05T04:42:08Z"
lastCommitAt: "2026-12-12T18:47:33Z"
lastReleaseAt: "2026-01-27T09:25:04Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 77
undervaluedScore: 40
maintainers: ["pfeiwu", "ksqsf"]
openGraphImageUrl: "https://opengraph.githubassets.com/8dc51ddca685167e4206ce321aa3fac1f5ba70c7751d4ccfbdbe14dfd07574b4/rimeinn/rime-mkm"
---

## MKM: moran, kagiroi and mungyeong, a set of CJK rime input schemas
This configuration includes three schemas: Moran (魔然), カギロイ (Kagiroi), and 문경 (Mungyeong), and implements the following integrations in the recipe:
- In Moran, use `ok` and `om` to invoke temporary input for the other two schemas
- In カギロイ and 문경, use `C/J/K+subsequent code` to invoke reverse lookup
- In カギロイ and 문경, use `` ` `` to call the Natural Code auxiliary codes from Moran, providing indirect auxiliary filtering

### Installation
#### 東風破² (plum 2)
Requires [rime-cli](https://github.com/lotem/rime-cli) version 0.2.1 or later to be installed beforehand, in order to obtain the `rime` command

```sh
rime install --frontend auto --deploy rimeinn/rime-mkm
```

#### First-generation plum
Requires [plum](https://github.com/rime/plum) to be installed beforehand, in order to obtain the rime-install tool

```sh
bash rime-install rimeinn/rime-mkm/mkm-packages.conf
```

#### ZIP package
On the [Release Page](https://github.com/rimeinn/rime-mkm/releases/tag/nightly), choose the corresponding ZIP package to download, extract it to the Rime user directory, and redeploy.
