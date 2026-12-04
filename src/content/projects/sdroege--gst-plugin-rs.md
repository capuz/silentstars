---
repo: "sdroege/gst-plugin-rs"
name: "gst-plugin-rs"
description: "Rust crate for writing GStreamer plugins and various plugins - This repository moved to https://gitlab.freedesktop.org/gstreamer/gst-plugins-rs"
readmeQualityOk: true
url: "https://github.com/sdroege/gst-plugin-rs"
homepage: "https://gitlab.freedesktop.org/gstreamer/gst-plugins-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["gstreamer", "rust", "multimedia", "codecs", "parsers", "demuxers", "plugins"]
stars: 151
forks: 38
openIssues: 0
closedIssues: 35
watchers: 8
contributors: 156
recentReleases: 0
createdAt: "2016-05-13T14:00:18Z"
lastCommitAt: "2026-12-04T19:15:40Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 90
undervaluedScore: 47
maintainers: ["sdroege", "seungha-yang", "tp-m"]
openGraphImageUrl: "https://opengraph.githubassets.com/71c7dcc7a16e3bdd955a80ec619dcd21f15eecc413d2f8f8c7e80627ca5afe07/sdroege/gst-plugin-rs"
---

# gst-plugins-rs [](https://crates.io/crates/gst-plugin) [](https://gitlab.freedesktop.org/gstreamer/gst-plugins-rs/commits/main)

Repository containing various [GStreamer](https://gstreamer.freedesktop.org/)
plugins and elements written in the [Rust programming
language](https://www.rust-lang.org/).

The plugins build upon the [GStreamer Rust bindings](https://gitlab.freedesktop.org/gstreamer/gstreamer-rs).
Check the README.md of that repository also for details about how to set-up
your development environment.

## Releases and git tags

Releases from this repository are done from the versioned release branches,
i.e. `0.14` right now, and there's a tag for each release, e.g. `0.14.2`.
Plugins that are ready for general usage are also published to [crates.io](https://crates.io).

Distributors should make use of these versions.

In addition there are `gstreamer-X.Y.Z` tags in this repository. These tags
are for internal use by [cerbero](https://gitlab.freedesktop.org/gstreamer/cerbero) and are
used for the binary releases published by the GStreamer project. These tags
are not supposed to be used by distributors.
