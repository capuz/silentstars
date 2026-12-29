---
repo: "zzstoatzz/plyr.fm"
name: "plyr.fm"
description: "audio streaming app"
readmeQualityOk: true
url: "https://github.com/zzstoatzz/plyr.fm"
homepage: "https://plyr.fm"
language: "TypeScript"
languages: ["TypeScript", "Zig"]
languagePcts: [38, 30]
stars: 24
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2025-10-31T20:37:21Z"
lastCommitAt: "2026-12-29T05:23:33Z"
lastReleaseAt: "2025-11-09T22:59:45Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 61
maintainers: ["zzstoatzz", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/c0d376dcf5972bdc97dd29bcf94875c48207c50b31cc5eed1a3c0c0b130d57e1/zzstoatzz/plyr.fm"
discussionCount: 9
---

an audio app on [AT Protocol](https://atproto.com). play tracks, albums and playlists, put up your own, tune in to radio, or listen with friends in a jam.

[**listen**](https://plyr.fm) · [get the iPhone app](https://testflight.apple.com/join/bkfHsqJn) · [docs](https://docs.plyr.fm) · [issues](https://tangled.org/plyr.fm/plyr.fm/issues)

## use

listening needs no account, and neither does reading the API. this week's most liked tracks:

```sh
curl "https://api.plyr.fm/xrpc/fm.plyr.unspecced.getTopTracks?period=week&limit=5"
```

the [developer docs](https://docs.plyr.fm/developers/) cover the rest, including a [Python SDK and CLI](https://docs.plyr.fm/developers/python/). agents can read [llms.txt](https://plyr.fm/llms.txt).

## develop

needs [just](https://just.systems) and [Bun](https://bun.sh).

```sh
just dev        # run the site
just check      # check the site
just ios        # run the iOS app
just check-app  # check the iOS app
just check-api  # check the API
```

the iOS app also needs Xcode and Node.js. the API needs Zig and [prek](https://github.com/j178/prek).
