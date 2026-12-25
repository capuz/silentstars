---
repo: "azuline/music"
name: "music"
description: "Music manager"
readmeQualityOk: true
url: "https://github.com/azuline/music"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["music-library", "filesystem", "metadata-management", "fuse", "tagging", "music-manager"]
stars: 18
forks: 2
openIssues: 3
closedIssues: 118
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2023-10-09T14:42:23Z"
lastCommitAt: "2026-12-25T03:34:52Z"
lastReleaseAt: "2024-05-07T18:19:57Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 85
undervaluedScore: 60
maintainers: ["azuline", "devin-ai-integration[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/beb18fde828ee2aff7b984d69067723921a90f46579a329981e4154116eee10b/azuline/music"
---

# Music

This project is a music manager for Unix-based systems.

At its core, this project is a Python library that provides an opinionated set of functions for managing a music library. On top of the library are two thin frontends: a command line interface and a virtual filesystem. Adding another frontend is not difficult, but I only have use for these two.

The two frontends are meant to be combined with a file manager (like nnn) and a media player (like mpv) to form a complete music system.

This is a personal pet project and is provided as-is. Bug fix PRs are welcome; new feature PRs are not.

# Requirements

This project requires that:

- All music files are on the local computer, in a single music directory.
- Every release is a directory directly inside the music directory.
- Every track is part of a release (a release may consist of a single track).
- Every file in the music directory can be safely written to.
- The audio files are in a supported format: MP3, M4A, FLAC, Ogg Vorbis, or Opus.
