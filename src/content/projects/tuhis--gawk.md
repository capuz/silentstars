---
repo: "Tuhis/gawk"
name: "gawk"
description: "Self-hosted, sub-500 ms live game streaming over WebTransport + WebCodecs — join by code, scales horizontally across a Go relay fleet."
readmeQualityOk: true
url: "https://github.com/Tuhis/gawk"
homepage: "https://tuhis.github.io/gawk/"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [44, 30]
topics: ["game-streaming", "go", "kubernetes", "low-latency", "quic", "self-hosted", "webcodecs", "webtransport"]
stars: 5
forks: 1
openIssues: 2
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-07-09T17:31:37Z"
lastCommitAt: "2026-12-29T17:41:31Z"
lastReleaseAt: "2026-07-12T21:39:46Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 54
maintainers: ["tuhokuutio[bot]", "ioio-fi-self-hosted-renovatebot[bot]", "riliisseri[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/40280ea03799c7f7d2dc39230404405734a9b66a84e8a0798700a18eee313b93/Tuhis/gawk"
---

# gawk

Self-hosted, low-latency live game streaming for the browser. A broadcaster
shares their screen; viewers join with a 6-character code and watch at
**sub-500 ms glass-to-glass latency** (≈50 ms measured on a hardware
encode/decode path) — no accounts, no plugins, no native app required.

**[gawk.ioio.fi](https://gawk.ioio.fi)** runs this exact stack. This
repository is everything needed to run your own: two Helm charts, two
images, and a **[self-hosting guide](https://github.com/Tuhis/gawk/blob/HEAD/docs/self-hosting.md)**.
