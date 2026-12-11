---
repo: "gnoooo/typst-ide"
name: "typst-ide"
description: "A modern Typst editor, with an intuitive writing experience."
readmeQualityOk: true
url: "https://github.com/gnoooo/typst-ide"
language: "JavaScript"
languages: ["JavaScript", "Rust"]
languagePcts: [45, 39]
stars: 27
forks: 2
openIssues: 1
closedIssues: 4
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-03-09T15:57:53Z"
lastCommitAt: "2026-12-11T19:54:21Z"
lastReleaseAt: "2026-07-04T22:17:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 48
maintainers: ["gnoooo", "Mordelia"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1177016535/56fb1d05-5c6b-45e1-88a7-c3a265f9d282"
---

Typst IDE is a desktop editor for [Typst](https://typst.app) documents that
runs entirely on your machine. It is [Typst Studio](https://gitlab.com/gnoooo/typst_studio)
rebuilt with Tauri and Rust: the Typst compiler is linked in as a library, so
the preview compiles in-process, follows your cursor and stays fluid on long
documents. Your files stay plain `.typ` files in a folder of your choice, fully
compatible with the Typst CLI and Typst.app.

## Why Typst IDE?

- **Local first**: no account, no cloud, no telemetry, no internet needed to write. The network is only used to download the Typst packages a document imports, to list the Typst Universe packages, and to check for a new version (Help menu, can be turned off). Projects are ordinary folders.
- **A live preview that follows you**: it compiles as you type, keeps the edited line around the middle of the preview, and a click in the preview moves the cursor to the matching source. Only the pages on screen are rendered, so a 300-page document stays fluid.
- **Multi-file projects**: edit any `.typ` file of the project (`Ctrl+P`) while the preview keeps compiling the main file, or preview the open file on its own.
