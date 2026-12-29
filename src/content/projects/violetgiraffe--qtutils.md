---
repo: "VioletGiraffe/qtutils"
name: "qtutils"
description: "Reusable C++ / Qt 6 components: dialogs, settings pages, theming, custom widgets, a live UI inspector, logging and other application plumbing"
readmeQualityOk: true
url: "https://github.com/VioletGiraffe/qtutils"
language: "C++"
languages: ["C++"]
languagePcts: [96]
topics: ["cpp", "cpp23", "dialogs", "qt", "qt-library", "qt-widgets", "qt6", "theming", "ui-inspector", "utility-library"]
stars: 24
forks: 9
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2014-04-22T18:10:31Z"
lastCommitAt: "2026-12-29T15:46:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 99
undervaluedScore: 66
maintainers: ["VioletGiraffe"]
openGraphImageUrl: "https://opengraph.githubassets.com/b8e5277dada8a1d4876931fa4a3dd31df52243bc5d755fef42b71785f93a2965/VioletGiraffe/qtutils"
---

# qtutils

Reusable Qt Core/Gui/Widgets facilities for application plumbing, dialogs, diagnostics, and custom widgets. The library targets C++23 and Qt 6.8+, and depends on `cpputils` plus the header-only `cpp-template-utils`.

## Facilities

### Application UI and dialogs

| Header | Facility |
|---|---|
| `appdialogs/caboutdialog.h` | About dialog populated from `QApplication` metadata, build date/time, Qt version, and optional application version/copyright values. `customContentLayout()` accepts application-specific widgets, placed between the version and copyright lines; `addAcknowledgements()` adds a list of third-party components there, with links and licenses. |
| `dialogs/csimpleprogressdialog.h` | Cancellable progress dialog with configurable text/range and optional automatic show-on-progress and close-on-completion behavior. |
