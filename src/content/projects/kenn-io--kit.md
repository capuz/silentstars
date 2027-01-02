---
repo: "kenn-io/kit"
name: "kit"
description: "general purpose shared toolkit library"
readmeQualityOk: true
url: "https://github.com/kenn-io/kit"
language: "Go"
languages: ["Go"]
languagePcts: [99]
stars: 7
forks: 10
openIssues: 37
closedIssues: 291
watchers: 0
contributors: 10
recentReleases: 10
createdAt: "2026-05-13T18:03:16Z"
lastCommitAt: "2027-01-02T09:39:58Z"
lastReleaseAt: "2027-01-02T09:49:35Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 97
undervaluedScore: 81
maintainers: ["rodboev", "wesm", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d33d1118b2560697f4aff152b67a3f69877b65818f8f90dba133e648e860ef5a/kenn-io/kit"
---

**Reusable Go building blocks for Kenn CLI and developer tools.**

kit is the shared foundation under kenn-io applications such as kata,
roborev, docbank, agentsview, and forge. Packages are small, app-neutral, and
usable by more than one caller: no product-specific config, database state, UI
behavior, or provider workflows live here.

## What you can do

- **Decode text as UTF-8.** [`textdecode`](https://github.com/kenn-io/kit/blob/HEAD/textdecode/) streams text using a supplied charset or an HTML declaration.
- **Shorten text without breaking a character.** [`textcut`](https://github.com/kenn-io/kit/blob/HEAD/textcut/) cuts
  text to a limit in bytes or code points, keeping accented letters and emoji
  whole.
- **Turn HTML into plain text.** [`htmltext`](https://github.com/kenn-io/kit/blob/HEAD/htmltext/) keeps paragraph
  breaks, table rows and cells, and image alt text. It can also add web and
  email addresses after link text.
- **Line up terminal tables.** [`termtext`](https://github.com/kenn-io/kit/blob/HEAD/tui/termtext/) writes columns that
  stay aligned when values contain Japanese, Chinese, or emoji.
