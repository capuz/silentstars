---
repo: "rswilem/winctrl-xplane-plugin"
name: "winctrl-xplane-plugin"
description: "This plugin allows you to use Winwing devices in X-Plane 12 without the use of SimAppPro."
readmeQualityOk: true
url: "https://github.com/rswilem/winctrl-xplane-plugin"
language: "C++"
languages: ["C++"]
languagePcts: [91]
stars: 66
forks: 36
openIssues: 2
closedIssues: 73
watchers: 10
contributors: 23
recentReleases: 0
createdAt: "2025-07-09T13:54:31Z"
lastCommitAt: "2026-12-27T15:26:49Z"
lastReleaseAt: "2025-08-06T18:45:31Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 99
undervaluedScore: 54
maintainers: ["rswilem", "mrkajetanp", "albertolg"]
openGraphImageUrl: "https://opengraph.githubassets.com/e1e207dd8fa65f3f40741431f260fab8c4e78a036cc4d0d6554721cfb00e61f0/rswilem/winctrl-xplane-plugin"
---

## WINCTRL plugin for X-Plane

For X-Plane 11 and X-Plane 12. Formerly the Winwing plugin for X-Plane.

This plugin allows you to use WINCTRL devices in X-Plane on MacOS and Linux.
The plugin theoretically works on Windows, but is not required there, as WINCTRL provides a native Windows driver through the SimAppPro software.

### Installation

1. Download the latest release from the releases page.
2. Unzip the downloaded file.
3. Copy the `winctrl` folder to your X-Plane `Resources/plugins` directory.
4. Start X-Plane.
5. Updating can be done by replacing the `winctrl` folder or using Skunkcrafts Updater if you have it installed.

For linux, see the [Linux udev rules](#linux-udev-rules) section below to ensure proper permissions and stable device recognition.
