---
repo: "jwilkins/booth"
name: "booth"
description: "Just works alternative to RekordBox (tested on on CDJ-3000X/CDJ-3000/CDJ-1500X, should work on anything now)"
readmeQualityOk: true
url: "https://github.com/jwilkins/booth"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["alphatheta", "cdj-3000", "dj", "pioneer", "pioneer-dj", "pioneerdj", "playlist", "setlist", "cdj-1500x", "cdj-3000x"]
stars: 32
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-08-01T09:49:42Z"
lastCommitAt: "2026-12-24T10:48:09Z"
lastReleaseAt: "2026-12-13T21:29:32Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 41
maintainers: ["claude", "jwilkins", "speed"]
openGraphImageUrl: "https://opengraph.githubassets.com/c2548c831d4a8c56ebf6bbfbc8d94d0fa02f8a001f412c50911a17f0b01499c3/jwilkins/booth"
---

# Booth

A DJ library that prepares tracks and writes the USB drives a Pioneer / AlphaTheta player reads —
without rekordbox anywhere in the process.

A **CDJ-3000X**, a **CDJ-1500X** and a **CDJ-3000 on firmware 3.22** all browse and play a drive
this writes, with nothing rekordbox has touched on it: playlists, track list, key search, colour
and three-band waveforms, beat grid, hot cues and phrases on a loaded track, from the slot and
over Pro DJ Link. That covers both on-drive database formats — the legacy one every player since
2009 reads, and the newer one every player sold since 2023 needs, which no other free tool had
been seen to write.

```sh
cargo run --release          # the library window
```

Everything runs on your machine. Nothing is uploaded, there is no account, and the one thing that
needs the network — asking AcoustID and MusicBrainz what a recording is — is a feature you turn on
with a free key.
