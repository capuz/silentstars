---
repo: "iznoguuud/d7studio"
name: "d7studio"
description: "D7 Studio: a modern IDE for Delphi 7, with a modernized RTL/VCL - UTF-8 Unicode, per-monitor DPI awareness and the current Windows API."
readmeQualityOk: true
url: "https://github.com/iznoguuud/d7studio"
language: "Pascal"
languages: ["Pascal"]
languagePcts: [100]
topics: ["delphi", "delphi7", "high-dpi", "ide", "object-pascal", "pascal", "per-monitor-dpi", "rtl", "unicode", "utf-8"]
stars: 39
forks: 12
openIssues: 2
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 10
createdAt: "2026-11-25T10:26:06Z"
lastCommitAt: "2026-12-01T02:25:15Z"
lastReleaseAt: "2026-11-29T13:48:33Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 76
undervaluedScore: 34
maintainers: ["iznoguuud"]
openGraphImageUrl: "https://opengraph.githubassets.com/c60e0039b733d0a086bbac1525d568170b8b93ce843fef9247128abcba1d340b/iznoguuud/d7studio"
---

# D7 Studio

An IDE for Borland Delphi 7 projects, written in Delphi 7. It keeps the layout and the muscle
memory of the Delphi 7 IDE, with the look of the running Windows. Its setup also modernizes the
installed Delphi 7's RTL and VCL in place: native Unicode, per-monitor DPI awareness and the
current Windows API.

## Download

The setup is on the [Releases](https://github.com/iznoguuud/d7studio/releases/latest) page:
`D7Studio-<version>-setup.exe`, with its SHA-256 in `D7Studio-<version>-setup.exe.sha256`.

It needs:
- an installed Delphi 7 with Update 1 (Delphi 7.1: Help | About shows "Version 7.0 (Build 8.1)");
  Setup checks every file it patches and changes nothing when one is not Update 1's;
- Windows 10 1903 or later, with the visual styles on;
- administrator rights.

A newer setup updates an installed D7 Studio in place and keeps its settings; D7 Studio finds a
newer release itself (*Help | Check for Updates*, and once a day at start-up), downloads its setup,
checks its SHA-256 and starts it, and shows the release notes at the new version's first start (and
from *Help | Release Notes*). Uninstalling D7 Studio gives Delphi 7 its own files back.
