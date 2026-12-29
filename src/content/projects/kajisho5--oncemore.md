---
repo: "kajisho5/oncemore"
name: "oncemore"
description: "DVD and Blu-ray authoring app for Mac: turn videos into disc images with menus, chapters, and subtitles."
readmeQualityOk: true
url: "https://github.com/kajisho5/oncemore"
homepage: "https://kajisho5.github.io/oncemore/"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [56, 41]
topics: ["authoring", "blu-ray", "dvd", "ffmpeg", "macos", "python"]
stars: 6
forks: 0
openIssues: 2
closedIssues: 194
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-10T08:59:54Z"
lastCommitAt: "2026-12-29T15:44:38Z"
lastReleaseAt: "2026-10-15T15:40:16Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 66
maintainers: ["kajisho5"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1412981824/845c6cc6-3aba-440d-a911-295965e0537d"
fundingLinks: ["GITHUB:https://github.com/kajisho5"]
---

# oncemore

*The DVD authoring app Mac forgot. Menus, chapters, ISO — once more.*

**Website: [kajisho5.github.io/oncemore](https://kajisho5.github.io/oncemore/)** · [日本語版 README](https://github.com/kajisho5/oncemore/blob/HEAD/README.ja.md)

On the site you can work the menus of four discs with a remote, read the manual, and copy a text that lets an AI
answer from it: the same manual in short pages, one for each topic (§560). It has buttons to share it on X or
Bluesky, or to copy its address (DECISIONS §434).

oncemore turns your video files into a **DVD-Video or Blu-ray disc image with
real menus**: a still menu with buttons, an auto-generated chapter menu with
thumbnails, chapter jumps, and "return to the menu when the movie ends". You
describe the disc in one JSON file and get a `.iso` you can play in VLC, burn,
or mount (or a web version that plays the disc in a browser).

It comes as an **authoring app that runs in your browser on your own Mac**
(`oncemore gui`), on top of a scriptable command-line core. Nothing is uploaded
anywhere: the app is served from your machine and works on your files.
