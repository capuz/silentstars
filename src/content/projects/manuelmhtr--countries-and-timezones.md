---
repo: "manuelmhtr/countries-and-timezones"
name: "countries-and-timezones"
description: "Minimalistic library to work with countries and timezones data"
readmeQualityOk: true
url: "https://github.com/manuelmhtr/countries-and-timezones"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["timezones", "iana", "iana-tzdb", "timezones-data", "countries"]
stars: 278
forks: 73
openIssues: 7
closedIssues: 49
watchers: 2
contributors: 10
recentReleases: 0
createdAt: "2016-01-23T23:44:43Z"
lastCommitAt: "2026-12-19T16:49:08Z"
lastReleaseAt: "2022-12-04T21:24:14Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 79
undervaluedScore: 29
maintainers: ["manuelmhtr", "hanming5", "jcfranco"]
openGraphImageUrl: "https://opengraph.githubassets.com/de0864032682f98208b0c5047880fee52ec29295c11848407c5848bbac78379f/manuelmhtr/countries-and-timezones"
fundingLinks: ["GITHUB:https://github.com/manuelmhtr"]
discussionCount: 2
---

> Look up countries and their timezones, and timezones and their countries. Small, dependency-free, and kept up to date with the [IANA Time Zone Database](https://www.iana.org/time-zones).

**[Try the live demo →](https://manuelmhtr.github.io/countries-and-timezones/)**

```javascript
import ct from "countries-and-timezones";

ct.getCountry("DE");
// { id: 'DE', name: 'Germany', timezones: [ 'Europe/Berlin', 'Europe/Zurich' ] }

ct.getCountryForTimezone("Asia/Tokyo").name;
// 'Japan'
```

- **Complete:** 248 countries and every timezone in the IANA database.
- **Small:** about 10 kB gzipped, with no dependencies.
- **Typed:** TypeScript types included. Country codes and timezone names are checked at compile time.
- **Works everywhere:** Node.js (ESM and CommonJS) and browsers.

## Contents

- [Installation](#installation)
- [Quick start](#quick-start)
- [API](#api)
- [Data models](#data-models)
- [Deprecated timezones](#deprecated-timezones)
- [TypeScript](#typescript)
- [Limitations](#limitations)

## Installation

```bash
npm install countries-and-timezones
```

Or load it in the browser from a CDN. The script defines a global variable named `ct`:
