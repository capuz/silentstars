---
repo: "KDE/craft-blueprints-kde"
name: "craft-blueprints-kde"
description: "Project build blueprints for Craft - the meta build system and package manager"
readmeQualityOk: true
url: "https://github.com/KDE/craft-blueprints-kde"
homepage: "https://invent.kde.org/packaging/craft-blueprints-kde"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 24
forks: 33
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 120
recentReleases: 0
createdAt: "2017-08-30T12:59:28Z"
lastCommitAt: "2026-12-01T07:16:37Z"
status: "thriving"
tags: ["legacy_hero", "funded", "fork_magnet"]
healthScore: 89
undervaluedScore: 70
maintainers: ["TheOneRing", "asemke", "gerlachs"]
openGraphImageUrl: "https://opengraph.githubassets.com/8dfcac36286b85248adddaca30ba53e406b1046285d765f9b1eca453cf5d1a7a/KDE/craft-blueprints-kde"
fundingLinks: ["GITHUB:https://github.com/KDE", "CUSTOM:https://kde.org/community/donations/"]
---

# Branches

- `master`: update to existing stuff goes here (only supports Qt6)
- `dev`: ... unless it has chance of breaking everything and the kitchen sink then it goes here. Also, new caches go here. Only supports Qt6.
- `qt5-lts`: branch to continue support for Qt5, no major updates are expected here

# Dependency update merge requests

Renovate uses [release-monitoring.org](https://release-monitoring.org/) for all
Craft release lookups. To track a new package, find its matching Anitya project
and add its ID:

```python
self.releaseManagerId = 15235
self.defaultTarget = "1.2.1"
```

For shared version declarations, add the ID to the relevant `version.ini`:

```ini
[General]
releaseManagerId = 311432
defaulttarget = 6.31.0
```

These merge requests only bump the selected version and need to be manually
adapted.

# Test the build of a package / blueprint

All MR pipelines have several `build-package-*` jobs which you can use to test the build of a package for the different platforms supported by Craft.
The jobs need to know which package to build. There are several ways to achieve this.
