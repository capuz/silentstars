---
repo: "RandyNorthrup/ost"
name: "ost"
description: "Native Linux desktop client for Microsoft Teams: chat, channels, calls and meetings, calendar and files, built in Rust and Qt Quick. Unofficial, not affiliated with Microsoft."
readmeQualityOk: true
url: "https://github.com/RandyNorthrup/ost"
homepage: "https://github.com/RandyNorthrup/ost/wiki"
language: "Rust"
languages: ["Rust", "QML"]
languagePcts: [54, 38]
topics: ["calendar", "chat", "desktop-app", "linux", "linux-desktop", "meetings", "microsoft-365", "microsoft-teams", "office365", "qml"]
stars: 21
forks: 4
openIssues: 348
closedIssues: 29
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-11-04T19:24:26Z"
lastCommitAt: "2026-12-31T11:18:21Z"
lastReleaseAt: "2026-12-31T09:04:25Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded", "release_machine"]
healthScore: 81
undervaluedScore: 44
maintainers: ["RandyNorthrup", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1446101935/babc42d3-9d00-4c44-b6b7-acb6df45c4a9"
fundingLinks: ["GITHUB:https://github.com/RandyNorthrup", "CUSTOM:https://www.paypal.com/donate/?hosted_button_id=Q9VC7B42R7K82"]
discussionCount: 0
---

OST looks and works like Teams for Windows, screen for screen: chat,
channels, calls and meetings, calendar, files and settings. It is written
in Rust with a Qt Quick interface and has its own calling and media engine,
so it runs as a real desktop app, not a web page in a window. Sign in with
your Microsoft work or school account, your personal Microsoft account
(Teams for personal use), or both side by side.

## Install

Download your package from the
[latest release](https://github.com/RandyNorthrup/ost/releases/latest), then:

| System | Command |
| --- | --- |
| Ubuntu 26.04 | `sudo apt install ./ost-desktop_*.ubuntu26.04_amd64.deb` |
| Ubuntu 26.10 | `sudo apt install ./ost-desktop_*.ubuntu26.10_amd64.deb` |
| Debian testing | `sudo apt install ./ost-desktop_*.debian.forky_amd64.deb` |
| Fedora 45 | `sudo dnf install ./ost-desktop-*.fc45.x86_64.rpm` |
| openSUSE Tumbleweed | `sudo zypper install --allow-unsigned-rpm ./ost-desktop-*.suse.tw.x86_64.rpm` |
| Flatpak | `flatpak install --user ./OST-*-x86_64.flatpak` |
| Any distribution | `chmod +x OST-*-x86_64.AppImage && ./OST-*-x86_64.AppImage` |
