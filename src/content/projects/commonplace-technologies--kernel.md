---
repo: "commonplace-technologies/kernel"
name: "kernel"
description: "A modeling kernel for architecture based on paper surfaces: flat, ruled and developable faces you can cut from sheet and lay flat exactly. TypeScript, runs in a browser or Node."
readmeQualityOk: true
url: "https://github.com/commonplace-technologies/kernel"
homepage: "https://commonplace-technologies.github.io/kernel/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["architecture", "bim", "cad", "cadd", "computational-design", "computational-geometry", "computational-geometry-3d", "design", "design-tool", "design-tools"]
stars: 16
forks: 3
openIssues: 40
closedIssues: 21
watchers: 1
contributors: 2
recentReleases: 4
createdAt: "2026-12-02T23:37:39Z"
lastCommitAt: "2026-12-09T16:14:25Z"
lastReleaseAt: "2026-12-08T03:26:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 85
undervaluedScore: 49
maintainers: ["jbacus"]
openGraphImageUrl: "https://opengraph.githubassets.com/3fc8163fec1ba0da1475cdf84d6843c33819a9f54780755998d3eb4f178ddcac/commonplace-technologies/kernel"
---

# Commonplace kernel

A modeling kernel for architecture based on paper surfaces: flat, ruled and
developable faces that can be cut from sheet and laid flat exactly. It is
written in TypeScript and runs in a browser or in Node, with no native code,
no WebAssembly and no server.

It is two packages, and a server that lets an AI agent use them:

- `@commonplace-technologies/kernel` ([`src/kernel/`](https://github.com/commonplace-technologies/kernel/blob/HEAD/src/kernel/README.md)):
  the model, the verbs that edit it, its history, the read side, display
  tessellation, save and load.
- `@commonplace-technologies/kernel-step`
  ([`src/kernel-step/`](https://github.com/commonplace-technologies/kernel/blob/HEAD/src/kernel-step/README.md)): STEP reading and
  writing, an interop add-on. Import places manufactured parts bought from a
  catalog (fixtures, furniture) in a model for context; export sends parts to
  fabrication.
