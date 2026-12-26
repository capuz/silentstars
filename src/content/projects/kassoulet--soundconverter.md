---
repo: "kassoulet/soundconverter"
name: "soundconverter"
description: "GNOME powered sound conversion"
readmeQualityOk: true
url: "https://github.com/kassoulet/soundconverter"
homepage: "http://soundconverter.org"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 267
forks: 47
openIssues: 0
closedIssues: 0
watchers: 13
contributors: 25
recentReleases: 3
createdAt: "2008-04-01T20:25:26Z"
lastCommitAt: "2026-12-26T15:24:13Z"
lastReleaseAt: "2026-12-25T18:46:19Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 82
undervaluedScore: 38
maintainers: ["kassoulet", "jmaibaum", "City-busz"]
openGraphImageUrl: "https://opengraph.githubassets.com/cbd6faac672383801092d543fa4f3e37a95590ffbed2bc734b7ef0c86ad8178b/kassoulet/soundconverter"
---

# SoundConverter

application for the GNOME environment. It reads anything the GStreamer library can
read, and writes **Ogg Vorbis**, **FLAC**, **Wave**, **MP3**, **Opus**, **WMA** and **M4A** (AAC
and Apple Lossless) files.

This application is somewhat less fast than various command line tools.
Not a whole lot, however, and not enough to make me worry about
performance for the foreseeable future. If you want ultimate
performance, the command line tools are always going to be preferable.

## Building and Installation

Ubuntu and Arch packages exist in the official repositories.

Installing from source requires meson.

```bash
git clone https://github.com/kassoulet/soundconverter.git
cd soundconverter
git checkout main
meson setup builddir && meson install -C builddir

soundconverter
```

## Help

For command line args, see

```bash
soundconverter --help
gst-launch-1.0 --help-gst
```

and https://gstreamer.freedesktop.org/documentation/application-development/appendix/checklist-element.html

## Availability in Linux Distribution

## Testing

To start unittests, use

```bash
meson setup builddir && meson install -C builddir
meson test -C builddir
```
