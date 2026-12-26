---
repo: "wanderingmeow/furmony-gallery"
name: "furmony-gallery"
description: "Every Furmony adoption, on one page. The studio's whole listing on a phone: what is open, what it costs, and when it changes. Unofficial field guide. Orders go to the official site."
readmeQualityOk: true
url: "https://github.com/wanderingmeow/furmony-gallery"
homepage: "https://wanderingmeow.github.io/furmony-gallery/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-01T06:13:55Z"
lastCommitAt: "2026-12-26T23:43:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 51
maintainers: ["wanderingmeow"]
openGraphImageUrl: "https://opengraph.githubassets.com/426cf4114054a7715f95c0cb40a89d72ea9aa1d79b578c3d18f4c67936249ac5/wanderingmeow/furmony-gallery"
---

# Furmony Gallery

Furmony's adoption listings, all in one place.

What's open, what it costs, and when it changes. All in one optimized experience.

## About

_Furmony Gallery_ is a **static site** that reads the public listings of [Furmony](https://furmony.com) and puts every listing into one feed that loads fast on a phone.

- **One feed.** Built with the best-in-class **SolidJS** framework: only the cards actually on screen are rendered, and there is no virtual DOM tree to maintain or diff. The official site uses full-size pictures as thumbnails, so the 22 covers above the fold cost 14.05 MB there and 1.01 MB here.
- **Search by meaning, or by picture.** **Enhanced search** is off by default and still beta. It turns the search box into a sentence: type `a small dragon that loves meat` and it finds listings that show one, even if those words never appear. You can also upload a convention snapshot or a design draft and get listings that look similar. Both run on an embedding model and are turned on in the panel.
- **Market stats.** `/stats` shows price distribution, colors, species, and new listings per month.
