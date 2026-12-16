---
repo: "autobrr/blabbrr"
name: "blabbrr"
description: "A self-hosted IRC client that stays connected while your devices sleep."
readmeQualityOk: true
url: "https://github.com/autobrr/blabbrr"
homepage: "https://blabbrr.app/"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [32, 22]
topics: ["golang", "irc", "irc-client", "irc-server", "ircv3", "rust"]
stars: 11
forks: 1
openIssues: 25
closedIssues: 5
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-12-11T21:58:57Z"
lastCommitAt: "2026-12-16T01:06:57Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 83
undervaluedScore: 42
maintainers: ["s0up4200", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/52d2415cf510821a0e7c176abfe7c3a9ef08d56b7ebc420ab4e1335e97206cb1/autobrr/blabbrr"
fundingLinks: ["GITHUB:https://github.com/s0up4200", "BUY_ME_A_COFFEE:https://buymeacoffee.com/s0up4200"]
---

# blabbrr

blabbrr is a self-hosted IRC client for tracker chat. Its server stays connected for the browser and Rune desktop clients. You can [send live announcements to autobrr](#send-live-announcements-to-autobrr) over that same IRC connection and [choose how much history to keep](#manage-message-history).

## Run your own server

Install Go, Node.js, pnpm and Make. Run these commands from the repository root.

```sh
make build
./blabbrr create-user
./blabbrr serve
```

Open <http://127.0.0.1:7478> and sign in. Each server supports one account. If you skip `create-user`, the first visitor can claim it.

For access from other devices, put blabbrr behind an HTTPS reverse proxy and run `./blabbrr serve --secure-cookies`. See `./blabbrr serve --help` for all options.

**Keep `data/` and its backups private.** blabbrr stores IRC passwords, channel keys and the push signing key unencrypted in SQLite.
