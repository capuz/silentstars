---
repo: "TouaregWarrior/MMM-HolidayCountdown"
name: "MMM-HolidayCountdown"
description: "A MagicMirror plugin that tracks the number of days until your next schedule trip. You can put as many trips in as you like but it will only show a day countdown for the soonest 4. A trip will dissaper from the display once it is past, it will be replaced with the next trip."
readmeQualityOk: true
url: "https://github.com/TouaregWarrior/MMM-HolidayCountdown"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [89]
stars: 7
forks: 4
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2024-10-12T11:50:07Z"
lastCommitAt: "2026-12-12T21:24:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 55
maintainers: ["TouaregWarrior"]
openGraphImageUrl: "https://opengraph.githubassets.com/b6145d072a55986b01744da5e5be42c0a36a6dfda29585563068cfa5cd94eceb/TouaregWarrior/MMM-HolidayCountdown"
---

# MMM-HolidayCountdown

A [MagicMirror²](https://magicmirror.builders/) module by TouaregWarrior that shows how many days you have left until each holiday.

## Example

## Features

- Lists the nearest departures first and removes past trips at local midnight.
- Keeps countdowns right-aligned when long destination names wrap.
- Optionally highlights approaching holidays or hides the module between trips.

## Requirements

A working MagicMirror² installation. No API key or extra runtime packages are required. The module requests Roboto Condensed from Google Fonts and falls back to sans-serif if unavailable.

## Installation

```sh
cd ~/MagicMirror/modules
git clone https://github.com/TouaregWarrior/MMM-HolidayCountdown
```

Add your trips to config.js and restart MagicMirror².

## Updating

```sh
cd ~/MagicMirror/modules/MMM-HolidayCountdown
git pull
```

Restart MagicMirror². If your PM2 process is called MagicMirror, run `pm2 restart MagicMirror`.

## Configuration

Add the entry to the existing modules array in `config/config.js`. Replace the example date with your departure date.
