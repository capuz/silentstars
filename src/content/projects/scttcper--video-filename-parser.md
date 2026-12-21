---
repo: "scttcper/video-filename-parser"
name: "video-filename-parser"
description: "Scene release name parser"
readmeQualityOk: true
url: "https://github.com/scttcper/video-filename-parser"
homepage: "https://video-filename-parser.ep.workers.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["parser", "filename", "media", "scene", "release"]
stars: 85
forks: 9
openIssues: 4
closedIssues: 19
watchers: 2
contributors: 9
recentReleases: 0
createdAt: "2019-08-19T16:35:39Z"
lastCommitAt: "2026-12-21T19:51:57Z"
lastReleaseAt: "2020-01-09T03:40:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 85
undervaluedScore: 46
maintainers: ["scttcper", "ImmortalWhiteIsBack"]
openGraphImageUrl: "https://opengraph.githubassets.com/cab24afa219ad401af1837de50f36fd64252ae4d06b0c9ff65da8987377cd572/scttcper/video-filename-parser"
---

# video-filename-parser [](https://www.npmjs.com/package/@ctrl/video-filename-parser)

Parse movie and TV release names into normalized metadata. The parser is heavily inspired by
Radarr's movie parsing.

[Try the demo](https://video-filename-parser.ep.workers.dev)

## Installation

```console
npm install @ctrl/video-filename-parser
```

The package is ESM-only and requires Node.js 22 or newer.

## Usage

### Movies

```ts
import { filenameParse } from '@ctrl/video-filename-parser';

const movie = filenameParse('This.is.40.2012.PROPER.UNRATED.720p.BluRay.x264-Felony');
```

```json
{
  "title": "This is 40",
  "year": "2012",
  "resolution": "720P",
  "sources": ["BLURAY"],
  "videoCodec": "x264",
  "revision": {
    "version": 2,
    "real": 0
  },
  "group": "Felony",
  "edition": {
    "unrated": true
  },
  "languages": ["English"]
}
```

### TV shows

Pass `true` as the second argument to parse seasons, episodes, air dates, and other TV-specific
metadata.

```ts
const show = filenameParse('The Office US S09E06 HDTV XviD-AFG', true);

show.title;
// "The Office US"

show.seasons;
// [9]

show.episodeNumbers;
// [6]
```
