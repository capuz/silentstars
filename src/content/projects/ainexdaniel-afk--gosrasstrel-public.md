---
repo: "ainexdaniel-afk/gosrasstrel-public"
name: "gosrasstrel-public"
description: "Open-source code of the Госр расстрел site (gosrasstrel-queue.web.app): what is collected and where it is written"
originalDescription: "Открытый код сайта Госрасстрел (gosrasstrel-queue.web.app): что собирается и куда пишется"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/ainexdaniel-afk/gosrasstrel-public"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [97]
stars: 36
forks: 1
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-12-26T12:39:26Z"
lastCommitAt: "2026-12-26T20:44:38Z"
status: "thriving"
tags: []
healthScore: 60
undervaluedScore: 2
maintainers: ["ainexdaniel-afk"]
openGraphImageUrl: "https://opengraph.githubassets.com/dc3b41a49badfaf2806e251a33b4c32b2da1adb41d2ccfea9d127f74b7f45e11/ainexdaniel-afk/gosrasstrel-public"
---

# Госрасстрел · open source

A satirical parody of an electronic queue: https://gosrasstrel-queue.web.app/
Not a government service and not affiliated with any government authorities.

This is the full current code of the site, so anyone can check what is collected and where it goes.
The code was updated on December 26, 2026. Differences from the working version: the administrator's email address was replaced with `owner@example.com`, and the old file for the sponsor `sponsor.js`, which was removed from the site, was deleted (the site no longer loads it).

## What the site collects and where it writes

**Stays only on your phone or computer**
- Photo for the ticket, name, selected category, and the ticket itself. Everything is drawn in the browser (`dist/ticket.js`, `dist/app.js`) and is not sent to the server.
- Marks in the device's `localStorage`: whether a ticket was already counted, when the last visit was, the selected theme, and similar.
