---
repo: "ThemeParks/parksapi"
name: "parksapi"
description: "Backend library to fetch live theme park data"
readmeQualityOk: true
url: "https://github.com/ThemeParks/parksapi"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 150
forks: 39
openIssues: 0
closedIssues: 21
watchers: 11
contributors: 19
recentReleases: 0
createdAt: "2020-07-07T19:41:29Z"
lastCommitAt: "2026-12-29T08:06:50Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 99
undervaluedScore: 45
maintainers: ["cubehouse", "dependabot[bot]", "soepketel-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/2baeb072508da9ee61c384d4959b6824c8242615c27301b7dce6b91cfde8dcf7/ThemeParks/parksapi"
fundingLinks: ["GITHUB:https://github.com/cubehouse", "LIBERAPAY:https://liberapay.com/cube"]
---

# ThemeParks.wiki Park Data Backend

An open-source TypeScript library for fetching real-time theme park data — wait times, schedules, and entity metadata — from 88+ destinations worldwide.

This library powers the free API at [ThemeParks.wiki](https://themeparks.wiki).

**License:** MIT

## Sponsored By

## Quick Start

**Requirements:** Node.js 24+, npm 11+

```bash
git clone https://github.com/ThemeParks/parksapi.git
cd parksapi
npm install
touch .env             # Destination config (see Configuration)
npm run dev            # Test all parks
```

Most destinations need configuration values in `.env`, such as an app version, a client ID or a base URL. They aren't included in this repo. See [Configuration](#configuration).

## Usage

```typescript
import {getDestinationById} from '@themeparks/parksapi';

const dest = await getDestinationById('universalorlando');
const park = new dest.DestinationClass();

const entities = await park.getEntities();   // Rides, shows, restaurants
const liveData = await park.getLiveData();    // Wait times, statuses
const schedules = await park.getSchedules();  // Operating hours
```
