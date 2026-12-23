---
repo: "nangtani/blender-import-lwo"
name: "blender-import-lwo"
description: "This is an addon for blender that imports Lightwave models into Blender and works with 3.3+, cycles"
readmeQualityOk: true
url: "https://github.com/nangtani/blender-import-lwo"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 92
forks: 11
openIssues: 15
closedIssues: 17
watchers: 8
contributors: 5
recentReleases: 1
createdAt: "2019-01-15T21:54:23Z"
lastCommitAt: "2026-12-23T10:40:50Z"
lastReleaseAt: "2026-12-22T22:22:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 91
undervaluedScore: 45
maintainers: ["davekeeshan"]
openGraphImageUrl: "https://opengraph.githubassets.com/7c167638c370dc4c3994543b53316fd0f026948b89307331a48bb243cac768dd/nangtani/blender-import-lwo"
---

# Blender LWO Importer

This is a [LightWave](https://www.lightwave3d.com/) importer addon for [Blender](https://www.blender.org/).

It reads a LightWave object file, LWO, and converts it into a mesh with materials inside Blender. It also imports [scenes](#scenes), LWS, as a still. All three versions of the object format are supported:

| Format | LightWave version |
| --- | --- |
| LWOB | before 6 |
| LWO2 | 6 and later |
| LWO3 | 2018 and later |

## Install

Blender 4.2 or later is needed. For an older Blender use [release 1.4.8](https://github.com/nangtani/blender-import-lwo/releases/tag/v1.4.8) or earlier.

1. Download `io_scene_lwo.zip` from the [releases](https://github.com/nangtani/blender-import-lwo/releases) page. Don't unzip it.
2. In Blender open Edit > Preferences > Add-ons, and choose Install from Disk in the menu at the top right.

The rest of this repo is a project wrapped around the addon to enable testing, the addon itself is the subdirectory `io_scene_lwo`.

## Use

Choose File > Import > LightWave Object (.lwo), or drag a file into the 3D View.
