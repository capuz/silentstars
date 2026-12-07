---
repo: "carbonengine/core"
name: "core"
description: "Provides generic low-level functionality and cross-platform abstractions for system calls"
readmeQualityOk: true
url: "https://github.com/carbonengine/core"
language: "C++"
languages: ["C++"]
languagePcts: [90]
stars: 179
forks: 49
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 22
recentReleases: 4
createdAt: "2025-09-17T15:16:14Z"
lastCommitAt: "2026-12-07T13:04:57Z"
lastReleaseAt: "2026-12-04T17:05:10Z"
status: "thriving"
tags: []
healthScore: 86
undervaluedScore: 44
maintainers: ["ccptoebeans", "ccp-chargeback", "ccp-serpent"]
openGraphImageUrl: "https://opengraph.githubassets.com/b2dc482569dd7a8a58d844b1110b66d14514ba5a3fd6b70c7c56e90393c5b545/carbonengine/core"
---

# Carbon Core

## Overview

Provides generic low-level functionality and cross-platform abstractions for system calls

## 🛠️ Building

Build using provided `CMakeLists` in the repository root.

### Current requirements for documentation generation

1. Documentation can be built on either Windows or macOS
2. Doxygen 1.12.0 (or higher) installed on build machine

### Building the documentation

Documentation is built using the following defaults:
- TeamCity build agents: ON
- Local dev build: OFF

To override the default documentation build settings, turn the CMake option `BUILD_DOCUMENTATION` to `ON/OFF`.

Building the `INSTALL` target will build all documentation and place it in the path specified by `CMAKE_INSTALL_PREFIX`.

Entry point for the documentation is `documentation/index.html`.

Documentation can be built using either .rst (restructuredText) or .md (markdown) files as sources.

## 🤝 Contributing

Contribution follows the standard GIT PR model.

By submitting a pull request or otherwise contributing to this project, you agree to license your contribution under the MIT Licence, and you confirm that you have the right to do so.
