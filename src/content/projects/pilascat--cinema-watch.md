---
repo: "PilaScat/cinema-watch"
name: "cinema-watch"
description: "Hunts for tickets in Italian cinemas (UCI, The Space, the Webtic cinemas and 18Tickets): Telegram alerts with the seat map when showings come out or good seats free up"
readmeQualityOk: true
url: "https://github.com/PilaScat/cinema-watch"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["cinema", "self-hosted", "telegram-bot", "uci-cinemas", "unraid", "italy", "movie-tickets", "webtic"]
stars: 6
forks: 0
openIssues: 2
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-10-15T22:20:17Z"
lastCommitAt: "2026-12-22T20:13:21Z"
lastReleaseAt: "2026-10-20T11:05:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 88
undervaluedScore: 53
maintainers: ["PilaScat", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1421382235/a6e9203d-593a-484e-a245-6981f606ac10"
fundingLinks: ["GITHUB:https://github.com/PilaScat"]
---

## What it does

- **Hunts**: a film (even one not yet showing, searched by title), one or more cinemas, the hall formats (IMAX, XL, Infinity Vision…) and the dates, with optional filters for time (also different for each day of the week), days of the week and language.
- **Alerts on Telegram, ntfy, Discord, email and [over a hundred other services](https://github.com/PilaScat/cinema-watch/blob/HEAD/docs/notifications.md)**, through [Apprise](https://github.com/caronc/apprise): new showings, freed seats, last seats, cancelled or moved showings, with the seat map of the hall and the best free seats.
- **Good zone**: the rows and seats that suit, relative to the hall or fixed by clicking on the seat map, with the number of seats together required.
- **Links in the message**: Buy, Open hall and Open hunt. Refresh now, Mute for 24 h and Bought are in the web UI.
- **Cinemas**: UCI Cinemas, the 35 The Space Cinema, about 300 cinemas that sell with Webtic (Notorious, Cinelandia, Movie Planet and many independents) and the 18Tickets cinemas, sortable by distance from home; a missing 18Tickets cinema is added in Settings.
