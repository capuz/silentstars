---
repo: "commonplace-technologies/kernel"
name: "kernel"
description: "A modeling kernel for architecture based on paper surfaces: flat, ruled and developable faces you can cut from sheet and lay flat exactly. TypeScript, runs in a browser or Node."
readmeQualityOk: true
url: "https://github.com/commonplace-technologies/kernel"
homepage: "https://commonplace-technologies.github.io/kernel/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["architecture", "bim", "cad", "cadd", "computational-design", "computational-geometry", "computational-geometry-3d", "design", "design-tool", "design-tools"]
stars: 51
forks: 7
openIssues: 67
closedIssues: 141
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-12-02T23:37:39Z"
lastCommitAt: "2026-12-20T14:31:07Z"
lastReleaseAt: "2026-12-19T13:34:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 93
undervaluedScore: 43
maintainers: ["jbacus"]
openGraphImageUrl: "https://opengraph.githubassets.com/6756af9501c198d5d4da6a0c69aa6840100b11d5f7a7fe061d8f7862f4087cdd/commonplace-technologies/kernel"
---

# Commonplace kernel

A modeling kernel for architecture based on paper surfaces: flat, ruled and
developable faces that can be cut from sheet and laid flat exactly. It is
written in TypeScript and runs in a browser or in Node, with no native code,
no WebAssembly and no server.

It is a core package, five interop add-ons that read and write other
formats, an add-on for road and rail alignments, and a server that lets
an AI agent use them:

- `@commonplace-technologies/kernel` ([`src/kernel/`](https://github.com/commonplace-technologies/kernel/blob/HEAD/src/kernel/README.md)):
  the model, the verbs that edit it, its history, the read side, display
  tessellation, save and load, flat paper patterns, and drawn views of a
  model with hidden lines removed, as SVG or PDF.
- Five interop add-ons. The STEP, IFC and STL readers can run on a web
  worker so the page stays live, report their progress, hand over each
  body as it is built, and be canceled.
  - `@commonplace-technologies/kernel-step`
    ([`src/kernel-step/`](https://github.com/commonplace-technologies/kernel/blob/HEAD/src/kernel-step/README.md)): STEP reading and
    writing.
