---
repo: "Trott/music-routes-data"
name: "music-routes-data"
description: "Music Routes data: What musicians played on which tracks?"
readmeQualityOk: true
url: "https://github.com/Trott/music-routes-data"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 15
forks: 3
openIssues: 0
closedIssues: 48
watchers: 2
contributors: 2
recentReleases: 6
createdAt: "2013-11-21T20:12:08Z"
lastCommitAt: "2026-12-26T23:44:35Z"
lastReleaseAt: "2026-12-10T21:02:24Z"
status: "thriving"
tags: ["legacy_hero", "release_machine"]
healthScore: 100
undervaluedScore: 76
maintainers: ["Trott", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/729d0fcd1803cbaf785d22b0af2aafeca094c3419088bbca3227807cd8ea5eaf/Trott/music-routes-data"
---

music-routes-data
=================

Music Routes Data: What musicians played on which tracks?

Schema
======

Data is stored in JSON files in the `data` directory.

The graph has three collections:

* `tracks.json`: recordings, identified by a unique `_id` string.
* `individuals.json`: people, each with a unique `_id` string and a `names` array.
* `individual_track.json`: performance relationships with `individual_id` and
  `track_id` strings, plus an optional `credits` array (for example,
  `["vocals", "guitar"]`).

Individuals can include an optional `disambiguation` string to help readers
distinguish people who share a name. Use a short description based on verified
credits. Keep the description separate from the searchable aliases in `names`.
The library rejects empty or whitespace-only strings and non-string values on
creation, reading, and writing.

```json
{
  "_id": "Modesto Briseno (trumpeter)",
  "names": ["Modesto Briseno", "Modesto Briseño"],
  "disambiguation": "Trumpeter with Dawan Muhammad and Jeff Saxton"
}
```

Every track has this structure:
