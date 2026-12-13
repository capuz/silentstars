---
repo: "GioF71/spotconnect-docker"
name: "spotconnect-docker"
description: "Easily run SpotConnect (both UPnP and AirPlay modes) with docker"
readmeQualityOk: true
url: "https://github.com/GioF71/spotconnect-docker"
language: "Shell"
languages: ["Shell"]
languagePcts: [87]
topics: ["airplay", "spotconnect-airplay", "spotconnect-upnp", "spotify", "spotify-connect", "upnp", "dlna"]
stars: 21
forks: 1
openIssues: 1
closedIssues: 9
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2023-11-23T17:15:04Z"
lastCommitAt: "2026-12-13T18:13:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 34
maintainers: ["GioF71"]
openGraphImageUrl: "https://opengraph.githubassets.com/508cc64444aa22a033ce6190e9c0540e5ff5f47cc696924b1b0bfb06032ef361/GioF71/spotconnect-docker"
discussionCount: 1
---

# spotconnect-docker

A docker image for [SpotConnect](https://github.com/philippe44/SpotConnect).  
This repository replaces the previous [airplay](https://github.com/GioF71/spotconnect-airplay-docker) and [upnp](https://github.com/GioF71/spotconnect-upnp-docker) separate variants of the project, which will be no longer updated.  
The latest images include version [0.21.0](https://github.com/philippe44/SpotConnect/releases/tag/0.21.0).  

## References

This is based on [this project](https://github.com/philippe44/SpotConnect) by [philippe44](https://github.com/philippe44).  
In UPnP mode (`SPOTCONNECT_MODE=upnp`), it will let you use your upnp renderers (including those created with [upmpdcli](https://github.com/GioF71/upmpdcli-docker) and [mpd](https://github.com/giof71/mpd-alsa-docker)) as Spotify Connect devices.  
In AirPlay mode (`SPOTCONNECT_MODE=raop`), it will let you use your AirPlay renderers as Spotify Connect devices, including those that you have created using [Shairport Sync](https://github.com/mikebrady/shairport-sync).
