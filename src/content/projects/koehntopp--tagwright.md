---
repo: "koehntopp/tagwright"
name: "tagwright"
description: "Web based tagger running in docker, manages your FLAC and MP3 library including Discogs and Musicbrainz tagging, synced and plain lyrics, AcoustID, replay gain and dynamic range calculation"
readmeQualityOk: true
url: "https://github.com/koehntopp/tagwright"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [66, 26]
topics: ["discogs", "discogs-api", "discogs-client", "discogs-importer", "flac", "flac-files", "flac-mp3", "flac-tags", "mp3", "mp3-metadata"]
stars: 5
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 9
createdAt: "2026-11-08T20:03:35Z"
lastCommitAt: "2026-11-30T15:21:39Z"
lastReleaseAt: "2026-11-30T15:21:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 69
undervaluedScore: 47
maintainers: ["koehntopp"]
openGraphImageUrl: "https://opengraph.githubassets.com/abf1be531ae2c0166eaea64048f2bfb3ab442119286b74d7f262975a5b390d02/koehntopp/tagwright"
---

# Tagwright

A self-hosted web app that turns freshly downloaded FLAC and MP3 albums into clean, tagged, loudness-analysed albums with lyrics, and keeps your music library in one canonical folder layout.

One user, one browser tab. FastAPI backend, Next.js frontend, no database server, no account. The decisions behind every behaviour are in [docs/adr/](https://github.com/koehntopp/tagwright/blob/HEAD/docs/adr/README.md).

## What it does

You point Tagwright at two folders: a **staging folder** (where downloads land) and a **library folder** (what your music server reads). It then helps you take an album from one to the other.
