---
repo: "matthiaskoenig/sbmlutils"
name: "sbmlutils"
description: "Python utilities for SBML"
readmeQualityOk: true
url: "https://github.com/matthiaskoenig/sbmlutils"
homepage: "https://matthiaskoenig.github.io/sbmlutils"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["python", "sbml"]
stars: 45
forks: 13
openIssues: 0
closedIssues: 362
watchers: 3
contributors: 8
recentReleases: 0
createdAt: "2016-04-11T07:57:54Z"
lastCommitAt: "2026-12-20T14:52:32Z"
lastReleaseAt: "2017-11-12T16:45:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 98
undervaluedScore: 60
maintainers: ["matthiaskoenig", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/52a5ef969638ae80080f8087f5d36f745bf86bb1e96e3f81898d4db2c1442ef5/matthiaskoenig/sbmlutils"
---

# sbmlutils: python utilities for SBML

`sbmlutils` is a collection of python utilities for working with models in the [Systems Biology Markup Language](https://sbml.org) (SBML), with a Rust engine for SBML Level 3.

Features include

- **model creation** - a model is a python object, `create_model` writes it as validated SBML, with support for the `comp`, `fbc`, `distrib` and `layout` packages; the [package guides](https://matthiaskoenig.github.io/sbmlutils/packages/core/) also show how to use `groups` with libSBML
- **units** written as strings (`mmole/min/l`) and checked for consistency
- **annotations** - MIRIAM annotations and SBO terms, in the model definition or from an annotation spreadsheet
- **notes** written as markdown
- **model composition** - hierarchical models, merging and flattening
- **reading and writing** - read and write SBML files and strings, convert between SBML and Antimony
- **exports** - equations and executable code with [sbmlsim-core](https://matthiaskoenig.github.io/sbmlsim-core/odes/) and standalone HTML reports with [SBML4Humans](https://github.com/matthiaskoenig/sbml4humans)
