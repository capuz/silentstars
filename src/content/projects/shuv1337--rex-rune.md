---
repo: "shuv1337/rex-rune"
name: "rex-rune"
description: "Unofficial native Linux client for Rex, the terminal multiplexer from Superlogical. Written in Rust on Rune."
readmeQualityOk: true
url: "https://github.com/shuv1337/rex-rune"
language: "Rust"
languages: ["Rust"]
languagePcts: [87]
stars: 224
forks: 47
openIssues: 15
closedIssues: 96
watchers: 0
contributors: 22
recentReleases: 10
createdAt: "2026-11-01T09:03:32Z"
lastCommitAt: "2026-12-14T09:24:24Z"
lastReleaseAt: "2026-11-10T22:24:33Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 97
undervaluedScore: 32
maintainers: ["shuv1337", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6bb8831b2fe8b377ffbe4ab63c267714d660953c4500c6586bb50fd4274ad80d/shuv1337/rex-rune"
---

# Rex Rune

Rex Rune is an unofficial, independent native client for [Rex](https://www.superlogical.com/rex),
the terminal multiplexer from Superlogical. It attaches to an existing Rex
server. Closing the app detaches without stopping the server or its sessions.
A [personal server started over SSH](https://github.com/shuv1337/rex-rune/blob/HEAD/docs/hosts.md#ssh-setup) runs until it is
stopped or the host restarts. On Linux with systemd, logging out of the host
also ends the server and its sessions unless lingering is enabled for that login.
It is written in Rust on [Rune](https://github.com/anomalyco/rune) with
libghostty-vt for terminal emulation and the
[`rexrs`](https://github.com/a10y/rexrs) control SDK. Published binaries are
Linux-only; macOS and Windows build from source. Rex Rune is not affiliated
with, endorsed by or supported by Superlogical or the Rex authors.

## Install

Rex Rune is a desktop client, not a Rex server: every method installs only the
client, launcher and icons, never the `rex` server.
