---
repo: "kajisho5/oncemore"
name: "oncemore"
description: "DVD and Blu-ray authoring app for Mac: turn videos into disc images with menus, chapters, and subtitles."
readmeQualityOk: true
url: "https://github.com/kajisho5/oncemore"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["authoring", "blu-ray", "dvd", "ffmpeg", "macos", "python"]
stars: 6
forks: 0
openIssues: 2
closedIssues: 57
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-10T08:59:54Z"
lastCommitAt: "2026-12-18T08:56:30Z"
lastReleaseAt: "2026-10-15T15:40:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 97
undervaluedScore: 62
maintainers: ["kajisho5", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1412981824/2559b7fe-fa45-46b0-a8a0-ee4ae824dd95"
fundingLinks: ["GITHUB:https://github.com/kajisho5"]
---

# oncemore

*The DVD authoring app Mac forgot. Menus, chapters, ISO — once more.*

**Website: [kajisho5.github.io/oncemore](https://kajisho5.github.io/oncemore/)** · [日本語版 README](https://github.com/kajisho5/oncemore/blob/HEAD/README.ja.md)

oncemore turns your video files into a **DVD-Video or Blu-ray disc image with
real menus**: a still menu with buttons, an auto-generated chapter menu with
thumbnails, chapter jumps, and "return to the menu when the movie ends". You
describe the disc in one JSON file and get a `.iso` you can play in VLC, burn,
or mount (or a web version that plays the disc in a browser).

It comes as an **authoring app that runs in your browser on your own Mac**
(`oncemore gui`), on top of a scriptable command-line core. Nothing is uploaded
anywhere: the app is served from your machine and works on your files.

## What oncemore promises

These are the reasons it exists; the tests and CI guard each of them
(`tests/test_promises.py`), so they cannot quietly go away:
