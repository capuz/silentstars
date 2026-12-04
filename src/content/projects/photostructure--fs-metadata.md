---
repo: "photostructure/fs-metadata"
name: "fs-metadata"
description: "Cross-platform native Node.js module for fetching filesystem metadata"
readmeQualityOk: true
url: "https://github.com/photostructure/fs-metadata"
homepage: "https://photostructure.github.io/fs-metadata/"
language: "TypeScript"
languages: ["TypeScript", "C++"]
languagePcts: [74, 20]
topics: ["cjs", "esm", "filesystem", "gio", "linux", "macos", "metadata", "mount", "native", "node-addon"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2024-11-09T02:44:47Z"
lastCommitAt: "2026-12-04T04:40:11Z"
lastReleaseAt: "2025-01-10T05:33:02Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 70
maintainers: ["mceachen", "photostructure-bot"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/885645134/711f923a-8097-4935-b3c1-6e657cc1520c"
---

Cross-platform native Node.js module for filesystem metadata, mount points, and volume information. Built for and supported by [PhotoStructure](https://photostructure.com).

## Quick start

```bash
npm install @photostructure/fs-metadata
```

```typescript
import {
  getVolumeMountPoints,
  getVolumeMetadata,
} from "@photostructure/fs-metadata";

// List all mounted volumes
const mountPoints = await getVolumeMountPoints();
console.log(mountPoints);

// Get metadata for a specific volume
const metadata = await getVolumeMetadata("/");
console.log(metadata);
```

## Features

- **Volume management**: List mount points, subscribe to mount changes, get
  volume metadata, and watch available-space thresholds
- **Hidden files**: Get/set hidden attributes, recursive checks, cross-platform support
- **Performance**: Non-blocking async operations with timeout protection
- **TypeScript**: Type definitions with ESM and CommonJS support
