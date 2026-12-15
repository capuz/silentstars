---
repo: "mkearney/hoop2vec"
name: "hoop2vec"
description: "Source for hoop2vec.net, a basketball advanced analytics website for the NCAA, NBA, and WNBA. Teams and players. No ads, no account."
readmeQualityOk: true
url: "https://github.com/mkearney/hoop2vec"
homepage: "https://hoop2vec.net/"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["college-basketball", "nba", "nba-analytics", "ncaa-basketball", "sports-analytics"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-24T14:23:23Z"
lastCommitAt: "2026-12-15T22:41:53Z"
status: "thriving"
tags: []
healthScore: 100
undervaluedScore: 59
maintainers: ["mkearney", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/45e8d71c0ff69d1f16df2cf6f0162c462ef81359dc6482ef7dbfaff5046dcd4c/mkearney/hoop2vec"
---

# hoop2vec

Power ratings, game forecasts, player values, and team styles for men's and women's college basketball, the NBA, and
the WNBA. The college sites add draft prospects and NCAA bracket odds. The pro sites add playoff odds. NBA games and
the biggest college games get live pages with win probability after every play. The site is
[hoop2vec.net](https://hoop2vec.net). It's free, has no ads, and everything that runs it is in this repository.

Ratings update a few minutes after each game ends and are rebuilt from scratch every morning. Every forecast uses
only what was known before tip-off, and the models are graded on seasons they never saw.

## How it works

Each team gets an adjusted efficiency rating, an Elo rating, and a dynamic (Kalman) rating that starts each season
from its roster. Each player gets a point-in-time value: box plus/minus in college, and a box model fitted to lineup
RAPM in the pros. Roster strength is the minute-weighted sum, minus whoever is likely to sit.
