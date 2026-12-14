---
repo: "OpenIPC/waybeam"
name: "waybeam"
description: "Waybeam — standalone H.265 encoder, RTP streamer and camera-side daemon for FPV camera SoCs"
readmeQualityOk: true
url: "https://github.com/OpenIPC/waybeam"
homepage: "https://openipc.org"
language: "C"
languages: ["C"]
languagePcts: [94]
topics: ["fpv", "openipc", "waybeam"]
stars: 41
forks: 25
openIssues: 0
closedIssues: 7
watchers: 0
contributors: 11
recentReleases: 0
createdAt: "2026-03-15T10:41:17Z"
lastCommitAt: "2026-12-14T10:03:23Z"
lastReleaseAt: "2026-03-15T11:23:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "fork_magnet"]
healthScore: 100
undervaluedScore: 56
maintainers: ["snokvist", "claude", "tipoman9"]
openGraphImageUrl: "https://opengraph.githubassets.com/e29123fbbe90a9cb41ab0c45205b68212fa39b5117ac5f4775ad2efc56946df7/OpenIPC/waybeam"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/openipc"]
---

---

Waybeam is the camera-side daemon for the Waybeam FPV ecosystem. It owns
the ISP, sensor, and VENC channel on the vehicle, captures audio, streams
RTP video over UDP or Unix sockets (or whole frames into a frame-SHM
ring) to a ground station, optionally
records to SD card, and exposes the whole pipeline through a single
zero-restart HTTP API and a built-in web dashboard.

Three build-time SoC backends share one source tree:

- **Star6E** — SigmaStar Infinity6E (SSC30KQ, SSC338Q).
- **Maruko** — SigmaStar Infinity6C (SSC378QE).
- **CV610** — HiSilicon Hi3516CV610 with Sony IMX662 or IMX335, picked from
  the u-boot `sensor` env (initial streaming backend; advanced controls are
  being added in phases under #220).

Each binary is produced from the same `make build` invocation with
different `SOC_BUILD=` flags. SigmaStar MI vendor libraries are loaded via
`dlopen` so the binary stays small and the Maruko bundle can ship its
own copies of libs that stock OpenIPC Infinity6C firmware does not.
