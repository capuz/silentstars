---
repo: "leleliu008/ndk-pkg"
name: "ndk-pkg"
description: "A package builder for Android using NDK"
readmeQualityOk: true
url: "https://github.com/leleliu008/ndk-pkg"
homepage: "http://blog.fpliu.com/project/ndk-pkg"
language: "C"
languages: ["C", "Shell"]
languagePcts: [56, 42]
topics: ["android-ndk", "c", "cxx", "package-manager", "cli", "rust", "golang"]
stars: 98
forks: 20
openIssues: 1
closedIssues: 35
watchers: 4
contributors: 1
recentReleases: 0
createdAt: "2020-06-25T10:05:02Z"
lastCommitAt: "2026-12-01T09:08:58Z"
lastReleaseAt: "2024-06-26T13:50:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 85
undervaluedScore: 46
maintainers: ["leleliu008"]
openGraphImageUrl: "https://opengraph.githubassets.com/48105757e550bbd8e1649570591ce3a4f670d84c4b806db047aad2c39582538a/leleliu008/ndk-pkg"
---

# ndk-pkg

A package builder for [Android](https://www.android.com/) using [NDK](https://developer.android.google.cn/ndk)

## Caveats

Please read these caveats carefully before starting to use this software.

- This software is being actively developed. It's in beta stage and may not be stable. Some features are subject to change without notice.

- Please do NOT place your own files under `~/.ndk-pkg` directory, as `ndk-pkg` will change files under `~/.ndk-pkg` directory without notice.

- Please do NOT run `ndk-pkg` command in parallel so as not to generate dirty data.

## Platforms that this software can run on

|HostOS|HostArch|SubSystem|recommended|fully tested|fully supported|
|------|--------|---------|-----------|------------|-------|
|✶|`x86_64`|[Docker](https://www.docker.com/)|✔︎|✔︎|✔︎|
|[GNU/Linux](https://www.gnu.org/gnu/linux-and-gnu.en.html)|`x86_64`||✔︎|✔︎|✔︎|
|[Windows](https://www.microsoft.com/en-us/windows/)|`x86_64`|[WSL](https://docs.microsoft.com/en-us/windows/wsl/)||||
|[macOS](https://www.apple.com.cn/mac/)|`x86_64` `arm64`|||✔︎||
|[Android](https://www.apple.com.cn/mac/)|`aarch64`|[Termux](https://termux.dev/)||||

**Notes** :
