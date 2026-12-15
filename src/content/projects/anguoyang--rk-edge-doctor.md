---
repo: "anguoyang/rk-edge-doctor"
name: "rk-edge-doctor"
description: "Open-source diagnostics and acceptance toolkit for Rockchip edge boards (RK3588 / RK3576 / RK356x): board health checks, RKNN model CPU-fallback diagnosis, RTSP camera acceptance reports."
readmeQualityOk: true
url: "https://github.com/anguoyang/rk-edge-doctor"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["diagnostics", "edge-ai", "npu", "rk3568", "rk3576", "rk3588", "rk3588s", "rknn", "rockchip", "rtsp"]
stars: 6
forks: 0
openIssues: 3
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-11-01T00:08:04Z"
lastCommitAt: "2026-12-15T23:43:03Z"
lastReleaseAt: "2026-11-01T22:45:01Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 77
undervaluedScore: 39
maintainers: ["anguoyang"]
openGraphImageUrl: "https://opengraph.githubassets.com/b4448fd37a4c8f0b69bbb8b81ab7b541cab0a992b5c916daafceb61dde018e45/anguoyang/rk-edge-doctor"
discussionCount: 1
---

# RK Edge Doctor

Offline health checks for Rockchip boards, starting with RK3588/RK3588S. Finding
missing NPU devices, unreadable drivers, memory pressure and overheating should
not require installing a diagnostic stack. `board` and (since v0.2) `model` —
RKNN model diagnosis with CPU-fallback detection — run on Python 3.9+ and the
standard library only.

From this repository, run one command without installation:

```sh
PYTHONPATH=src python3 -m rkdoctor board --json examples/report.json --html examples/report.html
```

No network requests, telemetry, registration or license checks. No proprietary
Rockchip binaries or libraries are bundled. Unknown versions stay `unknown`;
unavailable sources are skipped with a reason and an actionable hint.

```text
+ soc: {"model": "Rockchip RK3588 fixture board", "rockchip": true, "soc": "rk3588"}
+ npu_driver: 0.9.8
+ npu_load: {"core0": 0.0, "core1": 15.0, "core2": 100.0}
...
ATTENTION | Reports: examples/report.json, examples/report.html
```

> The abbreviated output above illustrates the RK3588 fixture on an x86
> development host. For a real board run, see the RK3588 sample reports under
> `examples/` (16/16 checks pass).
