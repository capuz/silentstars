---
repo: "audiodestrukt/freedj-3000"
name: "freedj-3000"
description: "Open-hardware DJ deck"
readmeQualityOk: true
url: "https://github.com/audiodestrukt/freedj-3000"
homepage: "https://audiodestrukt.github.io/freedj-3000/"
language: "Rust"
languages: ["Rust"]
languagePcts: [82]
topics: ["aes67", "audio", "audio-streaming", "clap", "dj", "dsp", "raspberry-pi", "rust", "stem-separation", "time-stretching"]
stars: 114
forks: 12
openIssues: 60
closedIssues: 29
watchers: 3
contributors: 4
recentReleases: 10
createdAt: "2026-03-23T21:24:03Z"
lastCommitAt: "2026-12-13T18:12:53Z"
lastReleaseAt: "2026-11-12T09:36:51Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 86
undervaluedScore: 38
maintainers: ["dnewcome", "degeable"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1189983434/289a2cd8-6ca4-407b-890c-33954957feb3"
---

# OpenDeck (FreeDJ-3000)

An open-source DJ media player, in Rust. One deck with a CDJ-3000's screen,
keys and behaviour (or the XDJ-1000MK2's, switchable in MENU → SCREEN) that
speaks Pro DJ Link, so it joins a network of CDJ-3000s, XDJs and rekordbox as
one more player:

- it takes a free player number;
- it follows the master tempo, or takes master and the real decks follow it;
- it browses and loads from the other players' media;
- it serves its own music, which a CDJ-3000 lists, loads and plays with
  OpenDeck's beat grid, waveforms, key, hot cues and memory cues.

It ships as **OpenDeck DJ** for iPad and iPhone on the
[App Store](https://apps.apple.com/app/id6807472453), and as prebuilt
releases for Windows, macOS, Linux and Android, and as a VST3 / CLAP plugin.
Rendering is on the GPU (wgpu: Vulkan, Metal, or GL). Frames are paced from
the display, and the audio engine runs on its own real-time thread.

How it got here:

- [I cloned an XDJ-1000 and it runs on a Raspberry Pi](https://audiodestrukt.com/blog/posts/cloning-an-xdj-1000.html)
- [My XDJ clone grew a CDJ-3000 screen](https://audiodestrukt.com/blog/posts/freedj-cdj-3000-skin.html)

---
