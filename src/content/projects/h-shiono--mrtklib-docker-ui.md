---
repo: "h-shiono/mrtklib-docker-ui"
name: "mrtklib-docker-ui"
description: "Web UI for MRTKLIB — GNSS post-processing, real-time positioning, QZSS CLAS/MADOCA, in Docker"
readmeQualityOk: true
url: "https://github.com/h-shiono/mrtklib-docker-ui"
homepage: "https://h-shiono.github.io/mrtklib-docker-ui/"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [59, 40]
topics: ["clas", "gnss", "qzss", "rtklib", "madoca"]
stars: 13
forks: 3
openIssues: 25
closedIssues: 63
watchers: 0
contributors: 5
recentReleases: 5
createdAt: "2026-03-09T05:50:33Z"
lastCommitAt: "2026-12-29T11:57:04Z"
lastReleaseAt: "2026-12-23T03:54:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 93
undervaluedScore: 70
maintainers: ["h-shiono", "yasunorioi", "hal1278"]
openGraphImageUrl: "https://opengraph.githubassets.com/febd10c78b3de95a748b234b1287f69a43b5334390e7cb8090497956306d220f/h-shiono/mrtklib-docker-ui"
fundingLinks: ["GITHUB:https://github.com/h-shiono", "CUSTOM:https://hatognss.dev/oss/mrtklib/support/"]
---

# MRTKLIB Web UI

A web user interface for [MRTKLIB](https://github.com/h-shiono/MRTKLIB),
running entirely in a Docker container. MRTKLIB is a modernized C11
implementation of RTKLIB with MADOCA-PPP, CLAS PPP-RTK, and advanced
GNSS positioning capabilities. No compilation required — just
`docker compose up` and start processing GNSS data from your browser.

> **Status**: v0.5.2.
> Bug reports are welcome on
> [GitHub Issues](https://github.com/h-shiono/mrtklib-docker-ui/issues).

**Documentation: <https://h-shiono.github.io/mrtklib-docker-ui/>**

## What it does

- **Real-time** positioning with `mrtk run`, from receiver, NTRIP and
  correction streams (CLAS, MADOCA, Galileo HAS, BeiDou PPP-B2b, SouthPAN
  PVS, IGS-RTS), with live position, map, sky plot and SNR.
- **Post-processing** with `mrtk post`, every MRTKLIB option in one form,
  TOML import / export and presets, and a Result Viewer.
- **Streams**: relay and save streams with `mrtk relay`, configure
  Septentrio and u-blox receivers, and run CLAS to RTCM3.
- **Monitor**: decode a receiver or stream live (NMEA, SBF, UBX).
- **Tools**: RINEX conversion, Hatanaka compression, GNSS time converter,
  data downloader.
