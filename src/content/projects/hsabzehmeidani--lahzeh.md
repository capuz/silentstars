---
repo: "hsabzehmeidani/lahzeh"
name: "lahzeh"
description: "Lahzeh is a Linux command-line calendar that displays and converts Solar Hijri, Lunar Hijri, and Gregorian dates, with support for Iranian calendar events and configurable time zones."
readmeQualityOk: true
url: "https://github.com/hsabzehmeidani/lahzeh"
language: "C"
languages: ["C"]
languagePcts: [82]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2020-06-21T14:19:51Z"
lastCommitAt: "2026-12-29T17:29:13Z"
lastReleaseAt: "2026-12-29T17:30:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 68
undervaluedScore: 55
maintainers: ["hsabzehmeidani"]
openGraphImageUrl: "https://opengraph.githubassets.com/5b0d17f7a98a4b18e00fb455a68a8ceb722e9cd3ade6a479e41ee437d9dbb30b/hsabzehmeidani/lahzeh"
---

# Lahzeh Calendar

Lahzeh is a Linux command-line calendar for Solar Hijri, Lunar Hijri, and Gregorian dates. It displays the current date and time, converts dates between the three calendars, and lists calendar events for Iran.

## Portable Linux AppImage (x86_64)

Download the AppImage and its SHA-256 checksum from [GitHub Releases](https://github.com/hsabzehmeidani/lahzeh/releases/tag/v1.6.0). In the download directory, run:

```bash
sha256sum -c Lahzeh-1.6.0-x86_64.AppImage.sha256
chmod +x Lahzeh-1.6.0-x86_64.AppImage
./Lahzeh-1.6.0-x86_64.AppImage -d -t -e
```

The launcher uses Bash and system time-zone data. If FUSE is unavailable, run `./Lahzeh-1.6.0-x86_64.AppImage --appimage-extract-and-run -d -t -e`.

## Build from source on Linux

You need Bash, GNU Make, a C compiler and development headers, and time-zone data. On Debian, Ubuntu, and Linux Mint, install them with Git to fetch the source.

```bash
sudo apt update
sudo apt install git build-essential tzdata
```

Clone the project, build it, and display today's date, time, and events.

```bash
git clone https://github.com/hsabzehmeidani/lahzeh.git
cd lahzeh
./INSTALL
./AppRun -d -t -e
```
