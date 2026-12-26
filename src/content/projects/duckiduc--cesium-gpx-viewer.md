---
repo: "Duckiduc/cesium-gpx-viewer"
name: "cesium-gpx-viewer"
description: "GPX viewer using Cesium.js with React.js"
readmeQualityOk: true
url: "https://github.com/Duckiduc/cesium-gpx-viewer"
homepage: "https://gpx-viewer.ducki.dev/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [80]
topics: ["cesium", "cesium-ion", "cesiumjs", "gpx", "gpx-visualizer", "reactjs"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 9
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2023-07-11T20:37:34Z"
lastCommitAt: "2026-12-26T10:26:01Z"
lastReleaseAt: "2026-10-02T10:57:07Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 88
undervaluedScore: 60
maintainers: ["dependabot[bot]", "Duckiduc"]
openGraphImageUrl: "https://opengraph.githubassets.com/50f984d7662f54436990800ff974e50c91fbd5bd9dd4126943b0b21792f105ba/Duckiduc/cesium-gpx-viewer"
discussionCount: 2
---

# GPX Viewer with Cesium

A desktop GPX viewer built with Electron, React, Vite, and Cesium. This project allows you to visualize GPX (GPS Exchange Format) files on an interactive map using the Cesium library.

## Features

- Display one or more GPX files on a 3D globe with terrain.
- Manage tracks from the sidebar: pick a color, hide or show, remove, and reorder by dragging (the first track is drawn on top).
- Track statistics: distance, duration, average speed and elevation.
- Weather along a track for the date on the timeline, using [Visual Crossing](https://www.visualcrossing.com/).
- Preferences for API keys, metric or imperial units, temperature unit and globe lighting.

## Requirements

- Node.js 22.12 or newer
- A [Cesium ion access token](https://ion.cesium.com/tokens) (free)
- Optional: a Visual Crossing API key for the weather panel

## Installation

1.  Clone the repository:

    ```bash
    git clone git@github.com:Duckiduc/cesium-gpx-viewer.git
    ```

2.  Navigate to the project directory:

    ```bash
    cd cesium-gpx-viewer
    ```

3.  Install dependencies:

    ```bash
    npm install
    ```

4.  Start the app in development mode:
