---
repo: "trevercomb/SharkBiteTorrent"
name: "SharkBiteTorrent"
description: "Torrent client and download manager in one, with a built-in per-app VPN (Cloudflare WARP, Mullvad, PIA, NordVPN, IVPN or any WireGuard config). Windows, Linux, macOS."
readmeQualityOk: true
url: "https://github.com/trevercomb/SharkBiteTorrent"
language: "Go"
languages: ["Go"]
languagePcts: [81]
topics: ["bittorrent", "golang", "privacy", "torrent-client", "vpn", "wails", "wireguard"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-12T06:18:29Z"
lastCommitAt: "2026-12-19T09:34:26Z"
lastReleaseAt: "2026-10-12T21:45:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 89
undervaluedScore: 57
maintainers: ["trevercomb", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4ce93705193cd2e7365e2cf69ee915d3aaffecf98d014b7e5fe5b0f11a2b8337/trevercomb/SharkBiteTorrent"
fundingLinks: ["GITHUB:https://github.com/trevercomb"]
discussionCount: 1
---

A torrent client and download manager in one, with a VPN built in. Torrents, file links and<br>
  file-host downloads all go through the app's VPN; the rest of your computer keeps its normal connection.

---

## Why this exists

Most people who want their torrent traffic on a VPN have two options, and neither is great:

1. **Run a system-wide VPN.** Everything on the PC (games, streaming, work apps) now goes through it too, often slower or blocked.
2. **Use split tunneling or bind the client to a VPN adapter.** That's fiddly to set up, depends on the VPN app, and can **leak your real IP** if the VPN drops and the client falls back to the normal connection.

Shark BiteTorrent puts the VPN **inside the app**. The torrent engine has no network access except through its own WireGuard tunnel, so:

- nothing else on your computer is affected,
- there's nothing to install system-wide: no network adapter, no driver, no admin rights,
- and if the VPN goes down, torrents stop instead of leaking. That kill switch is a consequence of the design, not a setting you have to remember.
