---
repo: "rombat/musicbee-navidrome-sync"
name: "musicbee-navidrome-sync"
description: "CLI tool to sync a Navidrome DB with data from a MusicBee DB (playcounts, ratings, loved tracks, last played date...)"
readmeQualityOk: true
url: "https://github.com/rombat/musicbee-navidrome-sync"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["musicbee", "navidrome", "sync"]
stars: 75
forks: 3
openIssues: 0
closedIssues: 9
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2022-08-19T07:20:52Z"
lastCommitAt: "2026-12-23T10:44:40Z"
lastReleaseAt: "2024-07-28T15:56:30Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 80
undervaluedScore: 27
maintainers: ["rombat"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/526503531/88d7b3eb-73c8-4592-9a46-c2e37365bd5c"
fundingLinks: ["KO_FI:https://ko-fi.com/rombat"]
---

# MusicBee to Navidrome Sync (MBNDS)


## 🎶 Preamble

I've been using [MusicBee](https://www.getmusicbee.com/) for more than a decade. That means years of playcounts, ratings, loved tracks and so on.  
When I set up myself a [Navidrome](https://www.navidrome.org/) server, I didn't want to lose all those years of data, so I decided to do something to import them.
And I actually still use MusicBee, I only use Navidrome when I'm not home, so I wanted to be able to sync my local ratings/playcounts etc. from time to time.
Hence this project. It's probably a niche use case, but who knows, it can be useful to somebody?

## 🤔 Purpose

MusicBee to Navidrome Sync allows you to:

- import MB tracks playcount, ratings, loved tracks, last played date. You can add them to already existing ND data (for a first time sync), or update them occasionally if needed.
- update ND albums/artists playcount and last played date, and generate or update their ratings based only on ND data (see [Notes](#-notes));

## ❔ How to use it

1.
