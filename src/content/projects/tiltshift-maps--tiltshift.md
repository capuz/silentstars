---
repo: "tiltshift-maps/tiltshift"
name: "tiltshift"
description: "Small, self-hosted 3D maps for the web and iOS"
readmeQualityOk: true
url: "https://github.com/tiltshift-maps/tiltshift"
homepage: "https://tiltshiftmaps.com"
language: "Python"
languages: ["Python"]
languagePcts: [89]
stars: 14
forks: 13
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 11
recentReleases: 1
createdAt: "2026-12-23T06:31:52Z"
lastCommitAt: "2026-12-26T20:48:30Z"
lastReleaseAt: "2026-12-25T20:40:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 89
undervaluedScore: 59
maintainers: ["sridvijay", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0efb44b95ee468a9cb285aa484db038a56e48ab6901e7a739346e3bd4d681420/tiltshift-maps/tiltshift"
---

# Tiltshift

A 3D map for the web. Start with the world, then zoom into buildings, gardens and streets in New York, Boston, San Francisco, [Austin](https://github.com/tiltshift-maps/tiltshift/blob/HEAD/docs/data/austin.md) and [Washington, DC](https://tiltshiftmaps.com/map?city=washington-dc&place=us-capitol).

## Try the Web SDK

From this checkout, use Node.js 22.16 or later. The city files live outside Git. The second command downloads the release pinned in [tiles.json](https://github.com/tiltshift-maps/tiltshift/blob/HEAD/tiles.json).

```sh
npm ci
npm run tiles
npm start
```

Open the [live examples](http://localhost:4827/#code), change a color or model and choose **Download HTML**. Open the saved file in a browser. The editable example comes first, followed by the bundled SDK, MapLibre and licenses. The file loads its city tiles online.

**[Web SDK guide](https://github.com/tiltshift-maps/tiltshift/blob/HEAD/docs/host/web-sdk.md)** · [Interactive reference](http://localhost:4827/home/sdk/) · [Explore the map](http://localhost:4827/map) · [Try the drive](http://localhost:4827/navigation.html?play)

## Add it to your app

```sh
npm install @tiltshift-maps/sdk
```
