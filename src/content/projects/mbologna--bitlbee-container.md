---
repo: "mbologna/bitlbee-container"
name: "bitlbee-container"
description: "BitlBee IRC gateway in one container: Discord, Google Chat, Teams, WhatsApp and Mastodon plugins, plus a private Matrix homeserver with mautrix bridges for Messenger, Instagram, Signal, Slack and Telegram. TLS only, amd64/arm64, each service under its own user."
readmeQualityOk: true
url: "https://github.com/mbologna/bitlbee-container"
language: "Shell"
languages: ["Shell", "Dockerfile"]
languagePcts: [55, 45]
topics: ["docker", "bitlbee", "mastodon", "telegram", "discord", "matrix", "msteams", "whatsapp", "google-chat", "facebook-messenger"]
stars: 50
forks: 20
openIssues: 1
closedIssues: 10
watchers: 0
contributors: 9
recentReleases: 10
createdAt: "2015-06-27T11:17:33Z"
lastCommitAt: "2026-12-01T09:02:30Z"
lastReleaseAt: "2026-11-20T10:42:27Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "release_machine"]
healthScore: 98
undervaluedScore: 63
maintainers: ["mbologna", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a94e8dded77586c57e6f2242a92df69a629c0c5cca139ad6d1abc7c2966df4f4/mbologna/bitlbee-container"
---

# BitlBee Docker Container

[BitlBee](https://www.bitlbee.org/) with libpurple plugins, plus a private Matrix
homeserver and mautrix bridges, in one image for `linux/amd64` and `linux/arm64`.
It listens on two ports, both IRC over TLS:

- **6697**: BitlBee, for the protocols it reaches through plugins.
- **6698**: [matrix2051](https://github.com/progval/matrix2051), a second IRC
  network for Matrix and the bridged networks.

stunnel terminates TLS; BitlBee and matrix2051 listen on loopback only. Each
service runs as its own user and keeps its data in a directory only that user
can open, so a compromised plugin or bridge can't read the others' sessions,
keys or databases. s6-overlay supervises them from PID 1, as root with only
the `SETUID`, `SETGID`, `KILL`, `CHOWN` and `DAC_READ_SEARCH` capabilities. The
root filesystem can be read-only, leaving only the volume, `/run` and `/tmp`
writable. No file in the image is setuid or setgid, and downloaded binaries
are checked against their published checksums at build time.
