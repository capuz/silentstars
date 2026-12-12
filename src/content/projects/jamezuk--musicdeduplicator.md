---
repo: "JameZUK/MusicDeduplicator"
name: "MusicDeduplicator"
description: "Removes duplicate tracks from a music collection."
readmeQualityOk: true
url: "https://github.com/JameZUK/MusicDeduplicator"
language: "Python"
languages: ["Python", "Svelte"]
languagePcts: [64, 29]
stars: 8
forks: 2
openIssues: 1
closedIssues: 2
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2024-09-22T14:22:05Z"
lastCommitAt: "2026-12-12T15:58:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 57
maintainers: ["JameZUK"]
openGraphImageUrl: "https://opengraph.githubassets.com/1876c2b8f898765a8a7e90c8c0fe90fe5033f76cb71dd56379fcfcd43ec5651e/JameZUK/MusicDeduplicator"
---

# MusicDeduplicator

Find duplicate albums and tracks in a music library by **listening to them**, not
by trusting file names or tags, then remove the duplicates safely.

- **Compares the audio itself.** Every file is fingerprinted with Chromaprint and
  compared locally, so a FLAC and an MP3 of the same album match, and so do
  copies with different or missing tags. No account, API key or internet access
  is needed.
- **Keeps the best copy.** Lossless beats lossy, hi-res beats CD quality, higher
  bitrate beats lower. A copy is only removed if one of equal or better quality is kept.
- **Keeps releases intact.** Tracks are never taken out of an album you keep. A
  standard album isn't removed just because the deluxe edition contains it, a track
  an album repeats on purpose stays, and explicit and clean versions are never
  treated as duplicates. The tool finds exactly where they differ.
- **Never acts without a plan you can review.** `scan` changes nothing. It writes a
  plan saying what it would remove and which copy it keeps instead. `apply` re-checks
  every file before touching it, moves rather than deletes by default, and records
  everything so you can undo it.
