---
repo: "get-flaremail/fmail"
name: "fmail"
description: "Gmail on Cloudflare. Open source monorepo."
readmeQualityOk: true
url: "https://github.com/get-flaremail/fmail"
homepage: "https://flaremail.app"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [79, 21]
topics: ["cloudflare", "cloudflare-d1", "cloudflare-r2", "cloudflare-worker", "cloudflare-workers"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-18T03:47:50Z"
lastCommitAt: "2026-12-29T22:46:59Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 28
maintainers: ["FTCHD"]
openGraphImageUrl: "https://opengraph.githubassets.com/47de86f8568ccd31ddb497548f0bec79dc3c307d7acfcc04a30dc97a6961117b/get-flaremail/fmail"
---

# FMail

Mail on your own domain, in your own Cloudflare account. FMail is a mail app in the style of Gmail that runs on Cloudflare's free plan. Your mail stays in your account, and no one else's server reads it.

**[Try the demo](https://inbox.flaremail.app/demo/)** with made-up mail. It runs in your browser, and nothing you do leaves the tab.

The film is also in [full size](https://github.com/get-flaremail/fmail/blob/HEAD/.github/assets/film.mp4).

## What it does

- Conversations, stars, an archive, labels, and search that finds words in every message. Search options and operators work as in Gmail, such as `from:`, `has:attachment` and `after:`.
- Rich text, drafts that save as you write, files, and replies that open in place.
- Every address at your domain. You add the ones you use, each with its own signature, and mail for any other address waits under Other addresses, or bounces if you choose.
- People: give someone the mail of one address, and keep the others to yourself.
- Webhooks, signed, for the mail that arrives.
- Keyboard shortcuts as in Gmail. Press `?` to see them.
- Light and dark themes, and a layout for phones.

## How it works

FMail has three parts.
