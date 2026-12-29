---
repo: "mitsuki31/APTweak"
name: "APTweak"
description: "Android performance tweak module using shell: adjusts system properties and settings via ADB shell or on-device, with snapshot/restore, dry-run, status checks, and presets. Use at your own risk."
readmeQualityOk: true
url: "https://github.com/mitsuki31/APTweak"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["adb", "android", "android-optimization", "linux", "termux", "adb-shell", "android-performance", "android-tweaks", "brevent", "performance-tuning"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2024-07-05T10:49:28Z"
lastCommitAt: "2026-12-29T17:37:49Z"
lastReleaseAt: "2024-07-05T11:26:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 51
maintainers: ["mitsuki31"]
openGraphImageUrl: "https://opengraph.githubassets.com/bd42d0023fced4bc8f294f6242704f8efc9d5118e8f9e746fa3526a28cc72b06/mitsuki31/APTweak"
---

# APTweak

**APTweak** (*Aim for Performance Tweak*) is a shell module designed to boost device performance by tuning Android system properties and settings through the ADB shell.

The module can be applied from a computer over ADB or directly on-device using apps such as Brevent and Bugjaeger.

Tested successfully on Android 10 and Android 13.

> **Warning**
>
> Use this module at your own risk. The author is not responsible for any damage or issues caused by its use.
> If your device becomes unstable or lags after installation, uninstall the module and reboot your device; some configurations may be incompatible with your device.
>
> Installation may increase battery consumption. This module is **not intended for daily use**.

## Usage

1. Clone this repository (requires [Git](https://git-scm.com/)). If Git is not installed, install it with your package manager (`apt` or `pkg` on Termux):

   ```bash
   apt install git -y
   ```

   ```bash
   git clone https://github.com/mitsuki31/APTweak.git && cd APTweak
   ```

   Alternatively, use this command.
