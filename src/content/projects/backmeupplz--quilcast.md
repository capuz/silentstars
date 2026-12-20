---
repo: "backmeupplz/quilcast"
name: "quilcast"
description: "Open-source Farcaster client in the browser, with iPhone and Android apps, that talks straight to Quilibrium's Hypersnap network"
readmeQualityOk: true
url: "https://github.com/backmeupplz/quilcast"
homepage: "https://quilcast.com"
language: "TypeScript"
languages: ["TypeScript", "JavaScript", "HTML"]
languagePcts: [43, 27, 21]
topics: ["decentralized-social", "farcaster", "farcaster-client", "hypersnap", "preact", "quilibrium", "social-network", "typescript", "web3", "base"]
stars: 13
forks: 3
openIssues: 0
closedIssues: 16
watchers: 0
contributors: 5
recentReleases: 5
createdAt: "2026-10-20T18:17:04Z"
lastCommitAt: "2026-12-20T14:51:55Z"
lastReleaseAt: "2026-11-26T02:49:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 62
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/c885ed4ca018e74989a887ffe62172270b3ac7625b5c9b69cff9b921ab64edcf/backmeupplz/quilcast"
fundingLinks: ["GITHUB:https://github.com/backmeupplz", "BUY_ME_A_COFFEE:https://buymeacoffee.com/borodutch"]
---

# Quilcast

Quilcast is an open-source Farcaster client that runs in the browser, with apps for iPhone, iPad and Android. It talks straight to [Hypersnap](https://hypersnap.org), the Farcaster network that Quilibrium runs, rather than through a hosted API, and your signing keys stay in your own browser (unless you turn on X crossposting, which posts with a key of its own kept on our server).

Reads hit the public node's HTTP API, writes are protobuf messages signed in the browser and posted to `/v1/submitMessage`, and keys live in the browser's IndexedDB, never in `localStorage`. The only server is a tiny static host that also gives shared links proper previews and fetches other sites' pictures (avatars, link previews, embeds and mini app icons) for you, so those sites never see your IP address; only our own files, Farcaster's image CDN, Tenor's GIFs and imgur's pictures load directly (imgur refuses our server), along with Winamp skins from the Winamp Skin Museum when a profile uses one, and YouTube's player (youtube-nocookie.com) once you press play on a video.
