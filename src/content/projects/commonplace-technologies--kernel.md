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
stars: 41
forks: 6
openIssues: 50
closedIssues: 39
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-12-02T23:37:39Z"
lastCommitAt: "2026-12-11T18:26:54Z"
lastReleaseAt: "2026-12-11T19:54:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 88
undervaluedScore: 42
maintainers: ["jbacus"]
openGraphImageUrl: "https://opengraph.githubassets.com/c6c0cc788dd3f6242d954197b4ba8977cccc4e07025565ec5fef0c544a8f65e7/commonplace-technologies/kernel"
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
