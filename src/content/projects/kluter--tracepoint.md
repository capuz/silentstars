---
repo: "kluter/TracePoint"
name: "TracePoint"
description: "Locate the origin point of photographs using geometric ray intersection."
readmeQualityOk: true
url: "https://github.com/kluter/TracePoint"
homepage: "https://kluter.github.io/TracePoint/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [77]
topics: ["browser-tool", "geoint", "geolocation", "image-forensics", "osint", "photo-analysis", "investigation", "exif", "javascript", "maplibre"]
stars: 30
forks: 3
openIssues: 2
closedIssues: 34
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-09T19:16:54Z"
lastCommitAt: "2026-11-30T19:32:49Z"
lastReleaseAt: "2026-05-19T21:53:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 45
maintainers: ["kluter"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1234117832/0473d536-e39a-4513-aa08-47644c12ffbc"
discussionCount: 1
---

**Locate the origin point of a photograph using geometric ray intersection.**

`TracePoint` is a browser-based geolocation tool built for OSINT investigators, journalists, and researchers who already know how to geolocate images, and want a dedicated instrument to do it faster and more precisely. No uploads. No server. Everything runs locally in your browser.

**[Try it live → kluter.github.io/TracePoint](https://kluter.github.io/TracePoint/)**

---

## The Method

Draw a vertical line across a photograph and it passes through objects at different depths: foreground, midground, horizon. Each of those objects can be found on a map, and together they define a geographic bearing: a **ray**.

Repeat for a second line and you get a second ray. **Where the rays cross is where the photographer was standing.**

The more lines you add, the more rays are generated and the more robustly the intersection is averaged. This is a photographic application of the surveying technique known as **[Resection by Intersection](https://en.wikipedia.org/wiki/Position_resection_and_intersection)**, the same principle used to triangulate a position from known landmarks.

---
