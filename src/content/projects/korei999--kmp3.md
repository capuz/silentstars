---
repo: "korei999/kmp3"
name: "kmp3"
description: "my take on cli music player"
readmeQualityOk: true
url: "https://github.com/korei999/kmp3"
language: "C++"
languages: ["C++", "C"]
languagePcts: [53, 45]
stars: 40
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-10-23T21:58:02Z"
lastCommitAt: "2026-12-27T16:44:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 45
maintainers: ["korei999"]
openGraphImageUrl: "https://opengraph.githubassets.com/cc9deb784eca28eea422009373d8cd6d86d114756628a2f24a7e0adb8f09fe50/korei999/kmp3"
---

### Features
- Plays most of the audio/video formats.
- Cover image.
- MPRIS D-Bus controls.
- Any playback speed (no pitch correction).
- Mouse support.

### Usage
- Play each song in the directory: `kmp3 *`, or recursively: `kmp3 **/*`.
- To shuffle, sort, or filter songs, you can use a pipe: `ls ./* | sort -R | kmp3`.
- Navigate with vim-like keybinds.
- `h` / `l` seek back/forward.
- `n` / `p` next/prev song.
- `/` to search.
- `9` / `0` change volume, or `(` / `)` for smaller steps.
- `t` select time: `4:20`, `40` or `60%`.
- `z` focus selected song.
- `r` / `R` cycle between repeat methods (None, Track, Playlist).
- `m` mute.
- `q` quit.
- `[` / `]` playback speed shifting fun. `\` Set original speed back.
- `i` / `I` increase/decrease image size. `o` Set default size.

### Dependencies
C compiler: `clang >= 16.0` or `gcc >= 12`.\
Main packages: `libavformat libavcodec libavutil libswresample`.\
Audio backends: `alsa` or `libpipewire-0.3 #(linux)`, `sndio #(OpenBSD)`, `coreaudio #(Mac)`.\
For mpris support: `libsystemd` or `basu`.\
For image support: `chafa glib-2.0 libswscale`.

### Build
Run `./build.sh`.\
Read the script to see available options.
