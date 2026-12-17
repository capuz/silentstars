---
repo: "autobrr/blabbrr"
name: "blabbrr"
description: "A self-hosted IRC client that stays connected while your devices sleep."
readmeQualityOk: true
url: "https://github.com/autobrr/blabbrr"
homepage: "https://blabbrr.app/"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [36, 22]
topics: ["golang", "irc", "irc-client", "irc-server", "ircv3", "rust"]
stars: 17
forks: 1
openIssues: 37
closedIssues: 23
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-12-11T21:58:57Z"
lastCommitAt: "2026-12-17T11:23:31Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 87
undervaluedScore: 41
maintainers: ["s0up4200", "dependabot[bot]", "zze0s"]
openGraphImageUrl: "https://opengraph.githubassets.com/077d1bdc891fb5b81fb3db21aa493c2ae79b2e12b7cf1aa1da38d1867a419fab/autobrr/blabbrr"
fundingLinks: ["GITHUB:https://github.com/s0up4200", "BUY_ME_A_COFFEE:https://buymeacoffee.com/s0up4200"]
---

# blabbrr

> **Caution**
>
> **blabbrr is not ready for production.** Use it at your own risk.

blabbrr is a self-hosted IRC client for tracker chat. Its server stays connected for the browser and Rune desktop clients. You can [send live announcements to autobrr](#send-live-announcements-to-autobrr) over that same IRC connection and [choose how much history to keep](#manage-message-history).

## Run your own server

Install Go, Node.js, pnpm and Make. Run these commands from the repository root.

```sh
make build
./blabbrr create-user
./blabbrr serve
```

Open <http://127.0.0.1:7478> and sign in. Each server supports one account. On a password-only install, the first visitor can claim it if you skip `create-user`.
