---
repo: "hanskellner/Fusion360Image2Surface"
name: "Fusion360Image2Surface"
description: "Image2Surface Add-In for Autodesk Fusion 360"
readmeQualityOk: true
url: "https://github.com/hanskellner/Fusion360Image2Surface"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [73]
topics: ["fusion360", "mesh", "addin", "raster", "autodesk"]
stars: 394
forks: 60
openIssues: 4
closedIssues: 14
watchers: 30
contributors: 4
recentReleases: 0
createdAt: "2015-03-24T22:21:01Z"
lastCommitAt: "2026-12-18T22:23:41Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 89
undervaluedScore: 19
maintainers: ["hanskellner", "hanskwork"]
openGraphImageUrl: "https://opengraph.githubassets.com/d48287f4601f3a87f27c7145cd4ad2453247f9f5d014bd20e84c3439feca310f/hanskellner/Fusion360Image2Surface"
---

#  Autodesk Fusion Image 2 Surface Add-In

This project generates colored 3D surfaces from images. It can run as an
[Autodesk Fusion](https://www.autodesk.com/products/fusion-360/overview) add-in
or as a standalone web app.

## Standalone Web App

Open [Image 2 Surface on GitHub Pages](https://hanskellner.github.io/Fusion360Image2Surface/),
load an image, adjust the surface, and download either format:

- **GLB** — glTF 2.0 binary with indexed triangles, normals, and per-vertex RGB
  colors converted from image sRGB to glTF's linear color space. Coordinates
  are converted to meters and right-handed Y-up, as expected by glTF viewers.
- **OBJ** — triangulated right-handed Z-up geometry in the units selected in
  the app. RGB values are appended to each `v` record. This is a common OBJ
  extension, but applications that only implement the original OBJ
  specification may ignore the colors.

The standalone exporter removes invalid and degenerate faces and normalizes
face winding before calculating normals. These changes apply only to downloaded
models; Fusion continues to use its existing OBJ import path.
