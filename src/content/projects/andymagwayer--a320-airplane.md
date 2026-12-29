---
repo: "AndyMagwayer/A320-airplane"
name: "A320-airplane"
description: "The A320 Airplane Project is an open-source initiative aimed at improving flight safety and efficiency by incorporating advanced automation systems into an Airbus A320 aircraft. The project collaborates with aviation enthusiasts, engineers, and developers to contribute and innovate the next generation of automated flight control systems.  Project O"
readmeQualityOk: true
url: "https://github.com/AndyMagwayer/A320-airplane"
homepage: "https://a320-airplane-maga.netlify.app/"
language: "JavaScript"
languages: ["JavaScript", "CSS"]
languagePcts: [66, 21]
topics: ["a320", "airplane", "airplane-game", "portfolio"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-10-01T10:49:46Z"
lastCommitAt: "2026-12-29T22:48:45Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 81
maintainers: ["AndyMagwayer"]
openGraphImageUrl: "https://opengraph.githubassets.com/3f880b887cd5763b42b3aa9406c84719eeba8ca82a296548e822473243d6a853/AndyMagwayer/A320-airplane"
---

# A320 Airplane 3D Showcase

An interactive 3D visualization project featuring an Airbus A320 model, built with Three.js and GSAP for scroll-driven animations. The project is served via a lightweight Express server.

## Overview

This application renders a 3D model of an Airbus A320 (`assets/plane.obj`) within a WebGL environment. It leverages GSAP ScrollTrigger to sync camera movements and model orientation with the user's scroll progress, creating an immersive, performance-oriented experience.

## Features

- **3D Aircraft Rendering**: Uses Three.js for OBJ model implementation.
- **Scroll-Sync Animation**: Employs GSAP ScrollTrigger for controlled animation timelines.
- **Asset-Driven Design**: Features a collection of cloud, ground, and landscape textures for visual depth.
- **Geometry Processing**: Includes a dedicated utility script (`scripts/generate_plane_obj.js`) for model management.
- **Lightweight Server**: Built with Express 5 for fast, local content delivery.

## Technology Stack

- **Core**: Vanilla JavaScript, HTML5, CSS3
- **Graphics**: Three.js
- **Animation**: GSAP (ScrollTrigger)
- **Runtime**: Node.js or Bun
- **Server**: Express 5
