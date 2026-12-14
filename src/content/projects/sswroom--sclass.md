---
repo: "sswroom/SClass"
name: "SClass"
description: "Classes in C++ for building applications"
readmeQualityOk: true
url: "https://github.com/sswroom/SClass"
language: "C++"
languages: ["C++"]
languagePcts: [94]
stars: 14
forks: 10
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2021-01-15T16:50:03Z"
lastCommitAt: "2026-12-14T10:01:17Z"
lastReleaseAt: "2026-07-29T19:44:04Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 89
undervaluedScore: 78
maintainers: ["sswroom"]
openGraphImageUrl: "https://opengraph.githubassets.com/df595acb1dcb08d319cbf6348d9be47dbe0eaa03bce710a1b633cc131c374ccc/sswroom/SClass"
---

# SClass

Classes in C++(>=11) for building cross-platform applications.
See [SClassDemo](http://github.com/sswroom/SClassDemo) for sample usage

You need to generate ThirdParty files after getting file from git:
cd SClass
git submodule update --init
cd ThirdParty/miniz
mkdir _build
cd _build
cmake ..

For Windows version, please download [ffmpeg-master-latest-win64-gpl-shared.zip](https://github.com/BtbN/FFmpeg-Builds/releases/tag/latest) and extract to same directory as SClass.

It uses 'smake' as the build system. See [doc/smake.md](https://github.com/sswroom/SClass/blob/HEAD/doc/smake.md) for
smake usage and configuration syntax. smake can be compiled as follows:

In linux (x64)
```
cd build/Linux_x64
make smake
```

In Windows (x64)
```
cd build/Windows_x64
mingw32-make smake
```

In FreeBSD (x64)
```
cd build/FreeBSD_x64
gmake smake
```

GTKDrawEngine uses PangoCairo for text shaping and font fallback; its
development files must be available through `pkg-config`. In the Linux debug
build, run `smake GTKDrawEngineTest` and `./bin/GTKDrawEngineTest` for its
headless text-rendering regression test.
