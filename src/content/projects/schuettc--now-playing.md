---
repo: "schuettc/now-playing"
name: "now-playing"
description: "Raspberry Pi vinyl now-playing kiosk — Sonos line-in + Shazam + Discogs/MusicBrainz catalog enrichment + local fingerprint cascade"
readmeQualityOk: true
url: "https://github.com/schuettc/now-playing"
language: "Python"
languages: ["Python"]
languagePcts: [79]
stars: 12
forks: 1
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-27T23:44:41Z"
lastCommitAt: "2026-12-26T20:46:01Z"
lastReleaseAt: "2026-06-02T19:41:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 25
maintainers: ["schuettc"]
openGraphImageUrl: "https://opengraph.githubassets.com/02699e8eefd96bcc6ef287959af25a835e180aa1b8cc4a94a5f1b447e498f077/schuettc/now-playing"
---

# Now Playing

> Your turntable, on a screen.

A Raspberry Pi kiosk that listens to your Sonos zone's line-in stream and identifies what's playing on your turntable — track, artist, album, side timer, canonical album art — and renders it on a wall-mounted display in real time. Built around a continuous-heartbeat audio recognition cascade that gets smarter the more you play.

## What you see

- The display shows the track currently on the turntable, with high-resolution album art.
- Drop a needle on a new track: the display updates within ~15 seconds.
- Lift the needle: the display reverts to a clock after ~2 minutes.

Most of the time the kiosk runs hands-free. When Shazam can't identify a track, the kiosk shows a **BEST GUESS card** with the predicted next track from the album's tracklist and asks you to confirm with one tap. On subsequent plays it remembers and stops asking — the system gets smarter the more you play.
