---
repo: "rafaelromao/sandman"
name: "sandman"
description: "AFK coding agents orchestration in isolated sandboxes."
readmeQualityOk: true
url: "https://github.com/rafaelromao/sandman"
homepage: "https://sandman.run/"
language: "Go"
languages: ["Go"]
languagePcts: [95]
topics: ["agentic-coding", "agentic-workflow"]
stars: 10
forks: 4
openIssues: 9
closedIssues: 1496
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-05-08T20:07:33Z"
lastCommitAt: "2026-12-28T13:31:22Z"
lastReleaseAt: "2026-12-14T12:52:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 68
maintainers: ["rafaelromao", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c3af6eb99b55530c8db5effcbc29d36e3cd53803748cb7dafd19b1649cd51c7c/rafaelromao/sandman"
discussionCount: 0
---

# Sandman

Sleep while your agents code.

AFK coding agents orchestration in isolated sandboxes.

## Install

```bash
go install github.com/rafaelromao/sandman/cmd/sandman@latest
```

If Go is not installed, download a prebuilt binary from the
[latest release](https://github.com/rafaelromao/sandman/releases).
For a checksum-verified install with automatic platform detection:

```bash
curl -fsSL https://raw.githubusercontent.com/rafaelromao/sandman/main/scripts/install.sh | sh -s -- --include-prerelease
```

That command runs the installer from `main`. To run the installer of one
release instead, set `TAG` to its tag from the
[releases page](https://github.com/rafaelromao/sandman/releases):

```bash
TAG=vX.Y.Z
curl -fsSL "https://raw.githubusercontent.com/rafaelromao/sandman/${TAG}/scripts/install.sh" | sh -s -- --version "$TAG"
```

### Verify where a release was built

The installer checks the archive against `checksums.txt` from the same release.
This shows that the download is intact, not who built it. Releases after
`v1.0.0-rc.3` also have build provenance for each archive and for `checksums.txt`:
a signed record of the repository, workflow and commit that built the file.
