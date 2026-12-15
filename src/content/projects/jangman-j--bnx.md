---
repo: "JangMan-J/bnx"
name: "bnx"
description: "Run any rust crate binary without compiling or installing it."
readmeQualityOk: true
url: "https://github.com/JangMan-J/bnx"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-12-14T12:40:48Z"
lastCommitAt: "2026-12-15T09:57:28Z"
lastReleaseAt: "2026-12-15T09:05:12Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 43
maintainers: ["JangMan-J"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1496314517/5e67d6b2-0803-472b-8d17-a8b410c803bc"
discussionCount: 1
---

Run a Rust command without installing it globally. bnx finds a prebuilt
executable for your platform, verifies it, caches it, and runs it.

```sh
cargo install --locked bnx
bnx just --version                  # run a tool by crate name
bnx rg --version                    # run rg from ripgrep
bnx -p ripgrep@16.0.0 rg --version   # select a package and exact version
bnx --update                        # refresh the verified listing, not bnx
```

Prebuilt bnx binaries are also available from [GitHub Releases](https://github.com/JangMan-J/bnx/releases/latest).

## Running tools

bnx matches a crate name or executable name against a listing of verified
release archives. When several packages match, bnx prompts in a terminal and
reports the choices without prompting in scripts. Use `-p PACKAGE EXECUTABLE`
to pick one explicitly. Arguments after the tool name go straight to the tool.

On initial use bnx fetches the current listing. Subsequent lookups use a 
cached copy. Use `bnx --update` to refresh it manually. bnx checks every
archive's SHA-256 before caching. It does not compile incomplete binaries 
or fall back to unverified downloads.
