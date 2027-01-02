---
repo: "Jaxx497/NoctaVox"
name: "NoctaVox"
description: "Local TUI Music Player"
readmeQualityOk: true
url: "https://github.com/Jaxx497/NoctaVox"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 390
forks: 26
openIssues: 2
closedIssues: 17
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2025-05-27T20:10:15Z"
lastCommitAt: "2027-01-02T10:39:45Z"
lastReleaseAt: "2026-09-16T09:25:59Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 26
maintainers: ["Jaxx497", "mdas39"]
openGraphImageUrl: "https://opengraph.githubassets.com/74f2fd2794a0946bd5a41b17398417a54c422d92159c3746b46df7d03203d22c/Jaxx497/NoctaVox"
---

**A lightweight, Rust-powered TUI music player designed for local libraries and
terminal workflows.** 

## Features

- Gapless playback
- Queue support
- Playlist management
- Import/Export Playlists (M3U and CSV)
- ReplayGain support
- Multi-format audio ```mp3, m4a, wav, flac, ogg, opus, aiff, alac, webm```
- Live library reloading
- Custom theming with hot reload
- Vim-inspired key-bindings
- Single track loop mode
- Minimal-view mode (pictured below)
- Smart search matches against title, album and artist
- Waveform, oscilloscope, and spectrum visualizations
- Integration with system media controls\
- **No external dependencies required!**

## Installation

##### Prebuilt binaries are available on the [releases page](https://github.com/Jaxx497/NoctaVox/releases).

#### Cargo *(recommended)*
```bash
cargo install noctavox --locked 
```

#### Build Git Version

```bash
git clone https://github.com/Jaxx497/noctavox/
cd noctavox

# Run directly (use the release flag for best audio experience)
cargo run --release 

# Or install globally
cargo install --path .

# and run with the vox command:
vox
```
