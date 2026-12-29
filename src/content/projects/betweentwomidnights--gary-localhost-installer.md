---
repo: "betweentwomidnights/gary-localhost-installer"
name: "gary-localhost-installer"
description: "a one click windows installer and control center for gary4juce"
readmeQualityOk: true
url: "https://github.com/betweentwomidnights/gary-localhost-installer"
homepage: "https://thecollabagepatch.com"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [72, 20]
topics: ["ai", "vst", "ace-step", "foundation-1", "musicgen", "stable-audio", "melodyflow"]
stars: 13
forks: 2
openIssues: 1
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-09-02T10:12:19Z"
lastCommitAt: "2026-12-29T17:08:42Z"
lastReleaseAt: "2026-05-16T22:58:58Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 92
undervaluedScore: 70
maintainers: ["betweentwomidnights"]
openGraphImageUrl: "https://opengraph.githubassets.com/c0fe125c4150e6b82c2c55f307b88d2e49703fe98b54f621da6f533666ca53bf/betweentwomidnights/gary-localhost-installer"
---

# gary4local

this is a control center for running 9 music models directly on your
computer, on Windows, macOS (Apple Silicon) and Linux.

use it with [gary4juce](https://github.com/betweentwomidnights/gary4juce)
to run the models inside your DAW, or from the standalone app.

gary4local is built with Tauri, Rust, and Svelte. the old
PyInstaller/Inno Setup flow remains available in the older branch history.

## update 12/24 - v0.9.1

[download gary4local v0.9.1](https://github.com/betweentwomidnights/gary-localhost-installer/releases/tag/v0.9.1).

ACE Music's runtime couldn't load on macOS 13 or 14. it's built for macOS 13.3
and newer now, so press **update runtime** in the ACE Music row if it wouldn't
start on your mac.

yuey has two new choices for continuing a recording, both in its generation
panel:

- **audio tokenizer** can switch to
  [wannabe v3](https://huggingface.co/ManyOtherFunctions/Yue2-WannabeTokenizer)
  by ManyOtherFunctions, a 1.7 GB download. in our tests it stayed closer to the
  recording. the two write different music from the same clip, so try both.
- **keep my recording** puts your own audio back over the start of the
  continuation. it's off by default.
