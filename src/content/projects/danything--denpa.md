---
repo: "danything/denpa"
name: "denpa"
description: "A home TV recording server that works as soon as you insert a tuner and boot it up. You can watch both recordings and live TV in a browser or a dedicated TV app."
originalDescription: "チューナーを挿して起動すれば使える、自宅用のテレビ録画サーバ。録画もライブも、ブラウザや専用のテレビアプリで観られます。"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/danything/denpa"
homepage: "https://danything.github.io/denpa/"
language: "TypeScript"
languages: ["TypeScript", "C#"]
languagePcts: [68, 20]
topics: ["dtv", "typescript", "tv-recorder", "arib", "av1", "b-cas", "docker", "dotnet", "dvr", "epg"]
stars: 126
forks: 19
openIssues: 1
closedIssues: 106
watchers: 1
contributors: 14
recentReleases: 0
createdAt: "2026-07-24T16:21:20Z"
lastCommitAt: "2026-12-26T20:39:12Z"
lastReleaseAt: "2026-08-11T15:36:41Z"
status: "thriving"
tags: ["funded"]
healthScore: 100
undervaluedScore: 34
maintainers: ["github-actions[bot]", "5ym", "doa-renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ee627d4d9d91b4623e8844045cc543ab24a41dc961038af55fa6388847da0a71/danything/denpa"
fundingLinks: ["GITHUB:https://github.com/5ym", "KO_FI:https://ko-fi.com/yui5m"]
discussionCount: 3
---

# denpa

The documentation is also available at **[danything.github.io/denpa](https://danything.github.io/denpa/)**.

**A home TV recording server that works right out of the box once you insert a tuner and start it up.**
No configuration files are needed. The tuner type (terrestrial / satellite) is detected automatically, so you just press scan on the screen.
You don't need Mirakurun, EDCB, or a media server. Reserve recordings from the program guide, commercials are skipped automatically,
and you can watch both live and recorded programs in the browser with subtitles and data broadcasting. For TV, use the dedicated app [denpa-tv](https://github.com/danything/denpa-tv).

If you're upgrading from 1.x, first read [what changed in 2.0](https://github.com/danything/denpa/blob/HEAD/docs/v2.md) (screen locations and removed settings).

The video on screen is a fake broadcast made for testing.

For the other screens (program guide, clips, search, rules, settings), see [docs/screens.md](https://github.com/danything/denpa/blob/HEAD/docs/screens.md).

## Permitted use

denpa is meant for recording and watching privately, **with your own B-CAS card, within your own household**.
