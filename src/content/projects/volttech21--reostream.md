---
repo: "VoltTech21/reostream"
name: "reostream"
description: "A camera proxy for Reolink: pulls video over Reolink's own protocol and serves RTSP and HTTP for Frigate, go2rtc or any NVR. No ffmpeg in the serving path."
readmeQualityOk: true
url: "https://github.com/VoltTech21/reostream"
language: "Go"
languages: ["Go"]
languagePcts: [88]
topics: ["baichuan", "frigate", "go2rtc", "home-assistant", "neolink", "nvr", "reolink", "rtsp"]
stars: 258
forks: 21
openIssues: 10
closedIssues: 47
watchers: 3
contributors: 1
recentReleases: 10
createdAt: "2026-09-22T22:42:28Z"
lastCommitAt: "2026-12-04T19:51:16Z"
lastReleaseAt: "2026-10-21T16:30:45Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 84
undervaluedScore: 30
maintainers: ["VoltTech21"]
openGraphImageUrl: "https://opengraph.githubassets.com/a2f6e5eb40a1bd3b988840e00846cfc02bb2df86f83d1fad4f9c256abdc49b1b/VoltTech21/reostream"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/volttech21"]
discussionCount: 3
---

# reostream

A camera proxy for Reolink cameras. It sits between your cameras and Frigate (or any
NVR), pulls video over Reolink's own Baichuan protocol, and serves it as RTSP and HTTP
MPEG-TS.

It does not replace Frigate. Frigate still does detection and recording; reostream only
changes where Frigate gets the video from.

```
Reolink cameras --Baichuan--> reostream --RTSP--> go2rtc / Frigate / Blue Iris
                                        --HTTP--> mpv / VLC / scripts
```

## Why

Reolink's RTSP server is broken on some models. On a Duo 3 it gave green blocks, gray
frames and smearing. Same camera, same encoder, same thirty minutes, both transports:

| transport | segments | segments with bitstream errors |
|---|---|---|
| Baichuan | 184 | 0 |
| RTSP | 178 | 147 |

Reolink's own NVR looks fine because it uses Baichuan, not RTSP. A fisheye here also loses
about 21% of its frames over RTSP. Method in `docs/measurements.md`.

Neolink did this first and made the protocol understandable. It has had no commits since
January 2025. reostream is a new implementation, not a fork.
