---
repo: "m154k1/mpv-build-macOS"
name: "mpv-build-macOS"
description: "A set of scripts that help build mpv on macOS."
readmeQualityOk: true
url: "https://github.com/m154k1/mpv-build-macOS"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["macos", "mpv", "bash", "shell", "actions"]
stars: 42
forks: 6
openIssues: 0
closedIssues: 2
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2023-07-09T15:28:58Z"
lastCommitAt: "2026-12-13T19:02:55Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 88
undervaluedScore: 37
maintainers: ["m154k1", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/54ddd5b4abbdac363899db8ddc1d4f1a4bc3034bd24546b9b7354dba0d99c62a/m154k1/mpv-build-macOS"
discussionCount: 0
---

# mpv-build-macOS

A set of scripts that help build [mpv](https://mpv.io) on macOS.

> **Tip**
>
> Prebuilt mpv.app can be downloaded from [GitHub Actions](https://github.com/m154k1/mpv-build-macOS/actions/workflows/build.yml).
>
> Look for `mpv.tar.gz` artifact (requires macOS 27 or newer).

### Requirements

- [Xcode.app](https://developer.apple.com/xcode/)
- [Homebrew](https://brew.sh)

### Build and install

:arrow_right: Make sure Xcode is ready:

```sh
xcodebuild -runFirstLaunch
```

:arrow_right: Clone the repository:

```sh
git clone "https://github.com/m154k1/mpv-build-macOS.git"
cd mpv-build-macOS
```

:arrow_right: Install dependencies from Homebrew:

```sh
xargs brew install --formula < homebrew/build-deps.txt
xargs brew install --formula < homebrew/runtime-deps.txt
```

:arrow_right: Create an installation directory for local packages:

> **Note**
>
> If you want to use custom installation directory,
> set `PREFIX` environment variable instead.

```sh
sudo mkdir /opt/local
sudo chown "$USER":admin /opt/local
mkdir /opt/local/stow
```

:arrow_right: Fetch sources:

```sh
./fetch all
```

:arrow_right: Build mpv and its dependencies (select an option):
