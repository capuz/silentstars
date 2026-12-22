---
repo: "BlinkTagInc/node-gtfs-realtime"
name: "node-gtfs-realtime"
description: "Download GTFS-Realtime data as JSON. npx gtfs-realtime <url>"
readmeQualityOk: true
url: "https://github.com/BlinkTagInc/node-gtfs-realtime"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [50, 50]
topics: ["gtfs", "gtfs-realtime", "transit-data"]
stars: 22
forks: 2
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2022-05-28T01:21:48Z"
lastCommitAt: "2026-12-22T10:38:58Z"
lastReleaseAt: "2026-12-22T10:39:09Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 38
maintainers: ["brendannee"]
openGraphImageUrl: "https://opengraph.githubassets.com/d81e077d3083b3af9f389ab37e3c706af895866286001d319cbbd694b59ffc05/BlinkTagInc/node-gtfs-realtime"
---

# node-GTFS-Realtime

Convert a [GTFS-Realtime](https://gtfs.org/documentation/realtime/reference/) protobuf message into readable JSON.

Transit agencies share live updates in a format designed for computers. This library turns those updates into text you can open and search to see how late a bus is running, where a train is, or which routes a service alert affects.

Save the results as a JSON file or use them directly in JavaScript.

Working with **static GTFS**? Use [node-GTFS](https://github.com/BlinkTagInc/node-gtfs) to quickly parse a transit agency’s schedule and look up routes, stops, and scheduled arrival times.

[Example protobuf](https://github.com/BlinkTagInc/node-gtfs-realtime/blob/HEAD/examples/trip-update.pb) · [Decoded JSON](https://github.com/BlinkTagInc/node-gtfs-realtime/blob/HEAD/examples/trip-update.json)

## Quick start

Use Node.js 24.22.3 or later. Run this command to download [BART’s live trip updates](https://www.bart.gov/schedules/developers/gtfs-realtime).

```sh
npx gtfs-realtime https://api.bart.gov/gtfsrt/tripupdate.aspx
```

The command saves a JSON file in the current directory. Here’s an excerpt from a trip updates feed.
