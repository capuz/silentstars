---
repo: "muntalgk/Dalia"
name: "Dalia"
description: "Open SQLite database of Italian movie and TV torrents, indexed by IMDb id, with season and episode for series."
readmeQualityOk: true
url: "https://github.com/muntalgk/Dalia"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-12-25T23:50:31Z"
lastCommitAt: "2026-12-29T12:00:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 31
maintainers: ["muntalgk"]
openGraphImageUrl: "https://opengraph.githubassets.com/12a66376b693753b5567d66459522a4780f5ec478c892976c184761b7fe6db69/muntalgk/Dalia"
---

# Dalia

An Italian torrent hash index in a single SQLite file.

**English** · [Italiano](https://github.com/muntalgk/Dalia/blob/HEAD/README.it.md)

Dalia links IMDb ids to the Italian releases of movies and series. Look up a title by its id and you
get the hash, name and size of each release, with season and episode for series.

It currently holds more than 174,000 torrents for over 26,000 titles, and is updated every 6 hours when there
is new data.

## Getting started

Download the database and query it with any SQLite client:

```sh
curl -LO https://raw.githubusercontent.com/muntalgk/Dalia/main/torrents.db
sqlite3 torrents.db "SELECT name, size_bytes FROM torrents WHERE imdb_id = 'tt0114709';"
```

Or from Python, with nothing to install:

```python
import sqlite3

con = sqlite3.connect("torrents.db")
query = "SELECT infohash, name FROM torrents WHERE imdb_id = ? ORDER BY size_bytes DESC"
for infohash, name in con.execute(query, ("tt0114709",)):
    print(infohash, name)
```

The IMDb id is the `tt…` part of a title's address on imdb.com.

For series, this finds every release with season 1, episode 2, season packs included:
