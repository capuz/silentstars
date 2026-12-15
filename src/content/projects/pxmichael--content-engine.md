---
repo: "PXMichael/content-engine"
name: "content-engine"
description: "One long video in, a week of content out. Paste a YouTube URL, get scored 45 to 60 second clips and per-platform social copy. Live in 90 seconds, no editing software."
readmeQualityOk: true
url: "https://github.com/PXMichael/content-engine"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 21
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-08T21:18:56Z"
lastCommitAt: "2026-12-15T15:05:10Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 18
maintainers: ["PXMichael"]
openGraphImageUrl: "https://opengraph.githubassets.com/dc95f5e78be62a09f6a647f69849663fa3cb36f387473801bb2e288e6b0b35b1/PXMichael/content-engine"
---

# Content Engine

One long video in, a week of content out. Paste a YouTube URL, get scored 50 to 90 second clips and per-platform social copy. No editing software.

One engine, three surfaces. Pick the one your team uses:

- **Claude Desktop** through the `.mcpb` desktop extension (Claude Code works too).
- **Hermes Agent** through the native plugin.

## What it does

Five tools, the same names on every surface:

- `ce_fetch_transcript`: fetch the timestamped transcript and metadata for a YouTube video.
- `ce_score_moments`: score transcript segments and return the top non-overlapping 50 to 90 second clip candidates. Clip length varies with each moment's score.
- `ce_write_copy`: write a first draft of per-platform social copy from a clip transcript, after the clip is published. Pass the live URL; with none it leaves the link out instead of inventing one.
- `ce_cut_clips`: cut clips from a downloaded video with ffmpeg, burning in subtitles, with a face-tracked vertical crop and a verification probe.
- `ce_run`: the whole pipeline in one call. Fetch, score, and draft copy.

The scoring uses four criteria, each 1 to 5, for a max of 20 plus a length bonus:
