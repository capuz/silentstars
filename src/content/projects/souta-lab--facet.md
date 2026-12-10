---
repo: "souta-lab/facet"
name: "facet"
description: "Facet - Full-Vulkan Rendering Engine for Minecraft 1.12.2"
readmeQualityOk: true
url: "https://github.com/souta-lab/facet"
homepage: "https://s0u7a.net"
language: "Java"
languages: ["Java"]
languagePcts: [95]
topics: ["minecraft", "minecraft-forge", "vulkan"]
stars: 5
forks: 3
openIssues: 7
closedIssues: 130
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-10-08T11:10:35Z"
lastCommitAt: "2026-12-10T18:45:21Z"
lastReleaseAt: "2026-11-19T21:31:05Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 98
undervaluedScore: 77
maintainers: ["souta-lab", "teamnotus"]
openGraphImageUrl: "https://opengraph.githubassets.com/c8397b73b971551b16f01a8a6f9ebc89d3c7700d6744eb0dc16723c7e6fd1465/souta-lab/facet"
---

## Overview

Facet replaces Minecraft 1.12.2's renderer on CleanroomMC with a native Vulkan 1.3 engine. It creates the game window without an OpenGL context and renders terrain, entities, items, particles, sky, clouds, and the GUI directly through Vulkan.

Facet is a full rewrite from the former `celtium` codebase. It is not based on Celeritas and contains zero Celeritas code.

Key design choices:

- **Client-side only.** Facet does not touch server-side logic or game ticks.
- **No GPU vendor-specific features.** Facet avoids extensions such as mesh shaders and instead uses GPU culling and indirect drawing to keep rendering GPU-driven. The same build is designed to run on integrated Intel GPUs (such as Intel UHD Graphics 630 and HD Graphics 620) as well as discrete GPUs. Outperforming Celeritas on integrated GPUs is a design goal.
- **Native shader pack support.** Iris-format shader packs are parsed in-house and translated directly into Facet's own Vulkan pipeline, rather than bolting on an Iris fork or an external addon.
- **Direct-GL converter for mods only.** Mods that issue raw OpenGL calls are served by a general-purpose GL-to-Vulkan converter.
