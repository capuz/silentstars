---
repo: "nangtani/blender-import-lwo"
name: "blender-import-lwo"
description: "This is an addon for blender that imports Lightwave models into Blender and works with 3.3+, cycles"
readmeQualityOk: true
url: "https://github.com/nangtani/blender-import-lwo"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 92
forks: 11
openIssues: 16
closedIssues: 16
watchers: 8
contributors: 5
recentReleases: 0
createdAt: "2019-01-15T21:54:23Z"
lastCommitAt: "2026-12-22T20:13:57Z"
lastReleaseAt: "2025-04-20T22:59:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 87
undervaluedScore: 39
maintainers: ["davekeeshan", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/7c167638c370dc4c3994543b53316fd0f026948b89307331a48bb243cac768dd/nangtani/blender-import-lwo"
---

# Download ADDON here:
What you see here is a project wrapped around an addon to enable testing, the addon itself is the subdirectory, `io_scene_lwo`.  If you just want the addon it is maintained in the release area:
[releases](https://github.com/nangtani/blender-import-lwo/releases)

# Blender LWO Importer

This is a [lightwave](https://www.lightwave3d.com/) importer addon for [Blender](https://www.blender.org/). 

It reads a lightwave object file, LWO, and converts it into a mesh with materials inside blender.

This design was forked from the blender-addons repo before it was removed from that [repo](https://github.com/nangtani/blender-addons/commit/31608d8ee37bd753573a10482a2514787b80f923).

* Support LWO, LWO2 and LWO3 format
* Support for cycles
* GUI navigation for missing images directory
* NGON support for keyhole NGONs
* Principled BSDF support
* LWO parsing is wholly in its own module, [lwo_strut](https://github.com/nangtani/lwo_strut), no blender elements, it can be used in other non blender projects.
* Regressable tests with checked in LWO examples

## blender-addon-tester 

Tests exist for this addon.
