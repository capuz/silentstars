---
repo: "jdx/mise-pkg"
name: "mise-pkg"
description: "A fast, embeddable native package manager in Rust — install packages from Nix, Homebrew, and Conda without installing any of them."
readmeQualityOk: true
url: "https://github.com/jdx/mise-pkg"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
stars: 22
forks: 1
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2026-12-16T19:00:54Z"
lastCommitAt: "2026-12-19T09:22:49Z"
lastReleaseAt: "2026-12-19T01:00:53Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 80
undervaluedScore: 37
maintainers: ["jdx", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ab73f402d39c934ecd83b65c8e64356014d304f9e1682ccd0708b17a0fa98131/jdx/mise-pkg"
fundingLinks: ["GITHUB:https://github.com/jdx", "CUSTOM:https://jdx.dev"]
discussionCount: 0
---

# mise-pkg

A native package manager for [mise](https://mise.jdx.dev), in early development.

Use `mise-pkg catalog --help` in a development build to inspect the signed
[index publication commands](https://github.com/jdx/mise-pkg/blob/HEAD/catalog/README.md). The release workflow and
the index update schedule are independent.

On Linux and macOS, `mise_pkg::nix::install` installs an independently pinned
Nix output from a binary cache without a system Nix installation. It verifies
the closure, keeps the original objects in a private store and publishes a
relocated copy in a single rename. The installer does not run package code.
