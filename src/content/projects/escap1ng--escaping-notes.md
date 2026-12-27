---
repo: "Escap1ng/Escaping-Notes"
name: "Escaping-Notes"
description: "Escap1ng's personal blog and journal · articles, collections, updates, gallery, projects — a long exposure of star trails."
originalDescription: "Escap1ng's personal blog and journal · articles, collections, updates, gallery, projects — a long exposure of star trails."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Escap1ng/Escaping-Notes"
homepage: "https://escaping.top"
language: "JavaScript"
languages: ["JavaScript", "Vue"]
languagePcts: [45, 39]
topics: ["blog", "canvas", "chinese", "markdown", "personal-blog", "python", "self-hosted", "vite", "vue3", "star-trails"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-09-01T01:20:05Z"
lastCommitAt: "2026-12-27T16:45:02Z"
lastReleaseAt: "2026-12-04T01:12:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 60
maintainers: ["Escap1ng"]
openGraphImageUrl: "https://opengraph.githubassets.com/8f21678321523e3046f0eb1e72d37db6b2beb0949f49ed78b8c4540f60642be8/Escap1ng/Escaping-Notes"
---

A personal blog recording technology, design, and life.

---

## Home page: fluid paper and dot-matrix masthead

The home page is an ice-blue fluid paper surface with a centered paper layer on top. The layer holds a dot-matrix masthead `ESCAPING NOTES`, an italic slogan line, and "Down ↓" at the bottom right. The whole site shares the same background texture, and secondary page content layers float directly above it.

**Fluid background** (`src/components/FluidVeil.vue` + `src/lib/fluid.js`) is a fixed WebGL1 canvas. The fragment shader uses 5x-frequency fbm for two-stage domain warping, then adds a layer of fine veins over a high-frequency detail canvas texture. It is layered in four colors, `u_base / u_vein / u_tide / u_bloom`, and gets denser toward the bottom of the page and fainter toward the top. Each of the two themes has four base colors (`--fluid-base / --fluid-vein / --fluid-tide / --fluid-bloom`):
