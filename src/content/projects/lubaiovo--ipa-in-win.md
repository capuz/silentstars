---
repo: "lubaiovo/IPA-In-WIn"
name: "IPA-In-WIn"
description: "Native Windows iOS ARM64 runtime environment. Source code is open for non-commercial use, and derivative works must share their source code."
originalDescription: "Windows 原生 iOS ARM64 运行环境。非商业源码开放，衍生作品源码共享。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/lubaiovo/IPA-In-WIn"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [69, 22]
stars: 15
forks: 5
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-05T20:56:07Z"
lastCommitAt: "2026-12-27T07:46:30Z"
lastReleaseAt: "2026-12-15T10:05:46Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 66
undervaluedScore: 10
maintainers: ["lubaiovo"]
openGraphImageUrl: "https://opengraph.githubassets.com/92f20adc214153ae7585dea7f8d1df13c3f44525d65eb1b31183e32bf545c21c/lubaiovo/IPA-In-WIn"
---

# IPA-In-WIn

Run iPhone IPA files directly on Windows. Drag an IPA into the app library, double-click it, and it launches in its own window. No Mac is needed, and the phone doesn't need to stay connected.

It is still far from finished. Everything written below is what I have actually run on my own computer. Anything I haven't tested is not claimed.

**The source code in the repository is still the version from December 15, 2026.** The "Current status" section describes the latest version on my computer, which is considerably newer than the code in the repository. The new source code is still being organized, and I'll push it once more of it is polished. The "Running it" section refers to the code currently in the repository.

## How it works

Early on, I also tried rewriting UIKit, Foundation, and other frameworks one by one by following the documentation, but I gave up: the scope was too large, and the details never matched. Now I've switched direction and let Apple's own system libraries run directly:
