---
repo: "tony2u/rad6studio"
name: "rad6studio"
description: "RAD Studio 6: a modern IDE for Delphi 6 and C++Builder 6, with a modernized RTL/VCL - UTF-8 Unicode, per-monitor DPI awareness and the current Windows API"
readmeQualityOk: true
url: "https://github.com/tony2u/rad6studio"
language: "Pascal"
languages: ["Pascal"]
languagePcts: [96]
topics: ["bcb6", "cppbuilder", "delphi", "ide", "pascal", "rad-studio", "windows"]
stars: 9
forks: 2
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-02T01:39:31Z"
lastCommitAt: "2026-12-15T09:51:23Z"
lastReleaseAt: "2026-12-04T13:09:35Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 83
undervaluedScore: 57
maintainers: ["tony2u"]
openGraphImageUrl: "https://opengraph.githubassets.com/802cceee5157c7b95be59f4f83863f1dcea4069464578111631cbed47edd67bf/tony2u/rad6studio"
---

# RAD Studio

**RAD Studio** is a C++Builder 6 IDE built from the [D6 Studio](https://github.com/iznoguuud/d6studio)
sources with C++Builder 6's `dcc32`, running on a modernized RTL/VCL. It opens, builds, designs and
debugs C++Builder 6 projects (`.bpr`) while keeping the layout and the familiar workflow of the
Delphi/C++Builder IDE. C++ code insight works on the VCL headers and the project's own files:
completion, parameter hints, Find Declaration, tooltips, Error Insight from `bcc32`, the navigation
bar and the Diagram, with the unit's header declarations merged in.

## Download

The setup is on the [Releases](https://github.com/tony2u/rad6studio/releases/latest) page:

`RADStudio-2.2.2.1-setup.exe`

RAD Studio checks its [GitHub releases](https://github.com/tony2u/rad6studio/releases) for updates
(*Help | Check for Updates*). **Update** downloads the new setup, verifies its SHA-256, restores the
previous C++Builder 6 patch from its backup, installs the new IDE over the old one and applies the
new patch; `D6Studio.ini` and the user's settings are kept.

It needs:
