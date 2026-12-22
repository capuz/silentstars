---
repo: "CleasbyCode/wbpdv"
name: "wbpdv"
description: "Steganography Tool for WEBP Images"
readmeQualityOk: true
url: "https://github.com/CleasbyCode/wbpdv"
language: "C++"
languages: ["C++"]
languagePcts: [95]
topics: ["data-hiding", "mastodon", "steganography", "tumblr", "webp", "hidden-files", "privacy-tool", "conceal-data", "zlib", "cli-tool"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2024-11-13T19:40:08Z"
lastCommitAt: "2026-12-22T20:24:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 58
maintainers: ["CleasbyCode"]
openGraphImageUrl: "https://opengraph.githubassets.com/40d0e5943fede745a6e983e3317ea519eca89474e30cae884a24aa809c6525d4/CleasbyCode/wbpdv"
---

# wbpdv

**wbpdv** is a Linux command-line tool that encrypts a file and embeds it in the metadata of a WebP image. You can still view the image in a WebP viewer. Anyone inspecting its metadata can detect the embedded data.

**Save the recovery KEY.** wbpdv prints it once during concealment and keeps no separate copy. Anyone with the image and KEY can recover the file. Send the KEY through a separate confidential channel.

You can also use the [web edition](https://cleasbycode.co.uk/wbpdv/app/). The commands and local security guarantees below describe the native C++ CLI.

## Try the demo

[Download the original demo WebP](https://raw.githubusercontent.com/CleasbyCode/wbpdv/main/demo_image/wbpdv_188189.webp) and save it as `wbpdv_188189.webp`. After installation, run `wbpdv recover wbpdv_188189.webp` in the download directory. At the `KEY:` prompt, enter `YT2m-hZFa-TFqa-3kC9-6amo-qyvh`. The demo recovers `bitter_lesson.txt` (6,877 bytes).
