---
repo: "vacuumboots/scenester"
name: "scenester"
description: "Clip films from your Plex library by picking the dialogue lines you want, or jump between beats found by scene detection. Frame-accurate 1080p exports, one container, no database."
readmeQualityOk: true
url: "https://github.com/vacuumboots/scenester"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [56, 28]
topics: ["docker", "fastapi", "ffmpeg", "plex", "self-hosted", "video", "homelab", "javascript", "pwa", "python"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-08-13T22:55:33Z"
lastCommitAt: "2026-12-29T00:14:27Z"
lastReleaseAt: "2026-12-10T21:46:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 55
maintainers: ["vacuumboots"]
openGraphImageUrl: "https://opengraph.githubassets.com/3113c0907fbe976c3d695fbb29f1c848758543473e427d7d18eded1f3dfbd0a5/vacuumboots/scenester"
---

# Scenester

**Clip movies from your Plex library by picking the lines of dialogue you
want.** Browse, scrub a live preview, mark a range, and download a
frame-accurate 1080p clip.

Self-hosted, one container, no database. It runs unprivileged, exports through
ffmpeg on the server, and uses an Intel iGPU if you have one.

  a public-domain film by <code>scripts/record_demo.py</code>.</sub>

  public-domain films: the real one is 2,106 titles, and their artwork is not mine to
  republish.</sub>

  from clipping; this query is from the 1928 film, so the result set is deliberately small.</sub>

  to jump. The ribbon above it is the entire film in 20 pixels, with a mark for every beat.</sub>

  pre-1930 titles; <code>scripts/fetch_demo_posters.py</code> and

## What it does

Most clip tools make you drag slider handles and hope. Scenester reads your
subtitles, so the clip range follows the script instead of an abstract
timeline.
