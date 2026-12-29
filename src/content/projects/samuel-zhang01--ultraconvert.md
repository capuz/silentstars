---
repo: "samuel-zhang01/UltraConvert"
name: "UltraConvert"
description: "Native macOS batch file conversion with Finder Quick Actions, local engines, and 62 format entries."
readmeQualityOk: true
url: "https://github.com/samuel-zhang01/UltraConvert"
language: "Swift"
languages: ["Swift", "Python"]
languagePcts: [59, 41]
topics: ["batch-conversion", "ffmpeg", "finder-quick-actions", "gdal", "local-first", "macos"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-06T15:27:19Z"
lastCommitAt: "2026-12-29T17:01:54Z"
lastReleaseAt: "2026-10-12T11:08:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 76
undervaluedScore: 55
maintainers: ["samuel-zhang01", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8f9c1dcb0204aab6a7ea519e02326f6eff2c8fcaa5d9d25aa7eda6b4a9a70492/samuel-zhang01/UltraConvert"
---

Convert audio, video, images, documents, maps and data locally on your Mac.</p>

UltraConvert is a native Mac app built with Swift and AppKit. It checks the files you add and shows compatible choices for each category. Conversion runs on your Mac without an account, file uploads or telemetry. Finder shortcuts and folder rules are optional.

## Install

The app targets **macOS 13 or later**. Some conversion tools may require a newer system. The universal app is signed with Developer ID and notarized by Apple. Local testing covers Apple Silicon. Intel hardware remains untested.

### Homebrew installation

With [Homebrew](https://brew.sh) installed, open Terminal and run these commands.

```sh
brew tap samuel-zhang01/ultraconvert
brew install --cask samuel-zhang01/ultraconvert/ultraconvert
open -a UltraConvert
```

The [project tap](https://github.com/samuel-zhang01/homebrew-ultraconvert) installs the app in Applications and downloads its conversion tools. Allow a few minutes for the first install. **Already have a copy?** [Adopt it or upgrade it](https://github.com/samuel-zhang01/UltraConvert/blob/HEAD/docs/INSTALL.md#homebrew-installation) to avoid duplicate Finder shortcuts.
