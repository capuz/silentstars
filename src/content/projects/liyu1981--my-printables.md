---
repo: "liyu1981/my-printables"
name: "my-printables"
description: "my-printables is a clone to printables.com for self host in nas as a 3d models manager"
readmeQualityOk: true
url: "https://github.com/liyu1981/my-printables"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [56, 42]
stars: 14
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-10-28T06:08:10Z"
lastCommitAt: "2026-12-26T11:59:02Z"
lastReleaseAt: "2026-11-02T05:48:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 73
undervaluedScore: 41
maintainers: ["liyu1981"]
openGraphImageUrl: "https://opengraph.githubassets.com/56bbfa9123a12beee280d08fc3138c8420c057acc33b467b46dc87f5c268b50f/liyu1981/my-printables"
---

# MyPrintables

Self-hosted, Printables-inspired 3D model library. One Go binary embeds the API, React SPA, migrations,
and the administrative CLI.

## Features

### Models and files

- Multiple 3D files per model: STL, 3MF, OBJ, PLY, GLB, GLTF, G-code (`.gcode`, `.gco`, `.g`), and STEP/STP
- In-browser 3D previews for every supported format, including STEP/STP via OpenCascade tessellation
- Inline gallery preview with previous/next navigation and a file switcher for multi-file models
- Fullscreen viewer with orbit/zoom/pan, wireframe controls, screenshots, and region-crop captures saved to the gallery
- G-code toolpath viewer with extrusion/travel paths, arcs, units, and absolute/relative coordinates
- **Slice in CubbySlicer** hand-off for STL, 3MF, OBJ, and STEP files, including private/members-only models
- PDF, TXT, Markdown, and ZIP attachments for instructions, profiles, and documentation
- Bulk folder import with recursive scanning, per-folder model creation, and a confirmation queue
- One-link import from Printables and Thingiverse into a private draft, with attribution and license checks
