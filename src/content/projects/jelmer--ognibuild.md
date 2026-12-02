---
repo: "jelmer/ognibuild"
name: "ognibuild"
description: "Detect and invoke build systems"
readmeQualityOk: true
url: "https://github.com/jelmer/ognibuild"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 24
forks: 4
openIssues: 28
closedIssues: 27
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2020-10-22T18:19:06Z"
lastCommitAt: "2026-12-01T23:50:07Z"
lastReleaseAt: "2024-06-07T12:47:40Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "legacy_hero", "funded"]
healthScore: 87
undervaluedScore: 56
maintainers: ["jelmer", "caretaker-janitor", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1056e11a0df7711a47ea6eef4357f1d4a5e05e920b2b01806d8dd74ba1180bfb/jelmer/ognibuild"
fundingLinks: ["GITHUB:https://github.com/jelmer"]
---

# ognibuild

Ognibuild is a simple wrapper with a common interface for invoking any kind of
build tool.

The ideas is that it can be run to build and install any source code directory
by detecting the build system that is in use and invoking that with the correct
parameters.

It can also detect and install missing dependencies.

## Goals

The goal of ognibuild is to provide a consistent CLI that can be used for any
software package. It is mostly useful for automated building of
large sets of diverse packages (e.g. different programming languages).

It is not meant to expose all functionality that is present in the underlying
build systems. To use that, invoke those build systems directly.

## Usage

Ognibuild has a number of subcommands:

 * ``ogni clean`` - remove any built artifacts
 * ``ogni dist`` - create a source tarball
 * ``ogni build`` - build the package in-tree
 * ``ogni install`` - install the package
 * ``ogni test`` - run the testsuite in the source directory
 * ``ogni cache-env`` - cache a Debian cloud image for testing (Linux only)

It also includes a subcommand that can fix up the build dependencies
for Debian packages, called deb-fix-build.
