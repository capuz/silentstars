---
repo: "Daronely/JarBrowser"
name: "JarBrowser"
description: "A Rust launcher for independent browser profiles on Windows and Linux. Each profile keeps its own history, favorites and settings."
readmeQualityOk: true
url: "https://github.com/Daronely/JarBrowser"
homepage: "https://github.com/Daronely/JarBrowser/releases/latest"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["browser", "multi-profile", "rust", "webview2", "windows", "wry", "linux", "privacy", "tao", "webkitgtk"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-02T19:19:50Z"
lastCommitAt: "2026-12-14T14:11:46Z"
lastReleaseAt: "2026-12-04T19:21:17Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 76
undervaluedScore: 56
maintainers: ["Daronely"]
openGraphImageUrl: "https://opengraph.githubassets.com/3c05ec20a784fc05ea16a81a2dd9922870f3cd99444b2f0f43262130647eb942/Daronely/JarBrowser"
promoted: true
postedAt: "2026-12-04T20:39:30.479Z"
---

## Take a first look

1. [Install JarBrowser](#install) and choose **New jar**. Give it a name and a color you can recognize at a glance.
2. Open a page and press <kbd>Ctrl</kbd> + <kbd>D</kbd> to save it. Open a second jar and compare the two start pages.
3. Return to the launcher to find either profile by name.

| Browser window | Favorites |
| :---: | :---: |
|  |  |

| Dark start page | Light start page |
| :---: | :---: |
|  |  |

| History | Launcher settings |
| :---: | :---: |
|  |  |

## How jars work

On Windows, creating a jar copies the executable and associates the copy with a profile directory. The application uses the system WebView. Profiles share the operating system and are intended for organization. Use an appropriate OS isolation boundary for untrusted workloads.

[Release notes](https://github.com/Daronely/JarBrowser/releases) · [Project history](https://github.com/Daronely/JarBrowser/blob/HEAD/history.md) · [License](https://github.com/Daronely/JarBrowser/blob/HEAD/LICENSE) · [Contact](https://t.me/daronelydev)
