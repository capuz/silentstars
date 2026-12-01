---
repo: "cococry/faith"
name: "faith"
description: "High performance instant messaging"
readmeQualityOk: true
url: "https://github.com/cococry/faith"
language: "Rust"
languages: ["Rust", "C", "C++"]
languagePcts: [42, 30, 25]
topics: ["freetype", "harfbuzz", "messaging", "messenger", "native", "native-ui", "opengl", "rust", "vulkan"]
stars: 46
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-06-01T09:26:26Z"
lastCommitAt: "2026-12-01T21:46:19Z"
lastReleaseAt: "2026-11-23T15:24:44Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 43
maintainers: ["cococry"]
openGraphImageUrl: "https://opengraph.githubassets.com/756adecb1d9e541692b977b7a54fe97bc90084c4ab722eb18c9e3413e7fa02d2/cococry/faith"
---

# faith

> **Warning**
>
> faith is in active pre-alpha development and is, from a user's point of view, currently unusable for its intended purpose.
>  However, this will change soon™.

**faith is an instant messenger optimized for security, 
native performance & user customization.**

The ***faith*** [<ins>UI client</ins>](https://github.com/cococry/faith/tree/main/faith-ui) is designed around native, GPU accelerated rendering
of arbitrarily large text message scrolls.

It implements a custom text layout and rendering engine, supporting
Unicode, international scripts, emoji, bidirectional text, ligatures 
and shaped glyphs.

The user interface is rendered through an optimized rendering backend abstraction over Vulkan and OpenGL. 
Windowing is handled by the implemented backends, which currently include **X11** and **Wayland**.

faith uses a **custom immediate-mode UI framework** whose rendering is event-driven to limit power consumption.
