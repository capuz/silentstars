---
repo: "rizkyhaksono/otakudesu-be"
name: "otakudesu-be"
description: "Anime API using Hono"
readmeQualityOk: true
url: "https://github.com/rizkyhaksono/otakudesu-be"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["anime", "anime-scraper", "rest-api", "anime-api", "nextjs15", "hacktoberfest"]
stars: 27
forks: 16
openIssues: 4
closedIssues: 4
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2024-01-12T16:06:14Z"
lastCommitAt: "2026-12-27T15:36:05Z"
lastReleaseAt: "2024-03-08T07:10:31Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 87
undervaluedScore: 61
maintainers: ["rizkyhaksono", "dependabot[bot]", "cursoragent"]
openGraphImageUrl: "https://opengraph.githubassets.com/e2bc89849c3e743c3c2363f87851405e2c667f3be3973e04678846d820b94814/rizkyhaksono/otakudesu-be"
---

# Otakudesu Community API

One read-only public API for **anime**, **comics**, **movies & series**, and **Indonesian live TV**.

This service replaces three separate backends (`otakudesu-be`, `nateegami-api`, `nateeflix-api`)
as a single Hono server on Bun. Community-built, community-maintained, MIT licensed.

## What it serves

| Domain | Source | What you get |
| --- | --- | --- |
| **Anime** | Otakudesu (scraped) | Ongoing / completed listings, A–Z directory, detail, episodes, batches, genres, schedule, search |
| **Comic** | Komiku (scraped HTML) | Listings, catalogue with genre/type filters and search, detail with full chapter list, and the **reader payload** — ordered page images with prev/next |
| **Movie & series** | [TMDB](https://www.themoviedb.org/) + embed providers | Metadata, cast, seasons, search, genres, trailers, official services in Indonesia, and embed sources |
| **Live TV** | [iptv-org](https://github.com/iptv-org/iptv) | Indonesian channels, categories, and a CORS-safe HLS proxy |
| **Radio** | [radio-browser](https://www.radio-browser.info/) | Indonesian stations, tags, and an audio proxy for streams the browser cannot reach |
