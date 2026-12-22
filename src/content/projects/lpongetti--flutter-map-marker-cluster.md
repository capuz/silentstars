---
repo: "lpongetti/flutter_map_marker_cluster"
name: "flutter_map_marker_cluster"
description: "Provides beautiful animated marker clustering functionality for flutter_map. Inspired by Leaflet.markercluster"
readmeQualityOk: true
url: "https://github.com/lpongetti/flutter_map_marker_cluster"
language: "Dart"
languages: ["Dart"]
languagePcts: [96]
topics: ["map", "clustering", "leaflet", "markercluster", "marker"]
stars: 296
forks: 260
openIssues: 0
closedIssues: 171
watchers: 12
contributors: 38
recentReleases: 0
createdAt: "2019-06-05T19:02:49Z"
lastCommitAt: "2026-12-22T10:37:59Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 75
undervaluedScore: 33
maintainers: ["lpongetti", "alehmazok", "ivanzhadnov"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e8b959c6cc68b5975d04ad145bb22c628dba7eae3d0487dc74e3c4d9f713366/lpongetti/flutter_map_marker_cluster"
---

# Flutter Map Marker Cluster

A Dart implementation of Leaflet.markercluster for Flutter apps.
This is a plugin for [flutter_map](https://github.com/johnpryan/flutter_map) package

## Usage

Add flutter_map and  flutter_map_marker_cluster to your pubspec:

```yaml
dependencies:
  flutter_map: any
  flutter_map_marker_cluster: any # or the latest version on Pub
```

[flutter_map](https://github.com/fleaflet/flutter_map/releases) package removed old layering system with v3.0.0 use `MarkerClusterLayerWidget` as member of `children` parameter list and configure it using `MarkerClusterLayerOptions`.
