---
repo: "amandykovxd/anticheat"
name: "anticheat"
description: "Hybrid Ring 0/3 Windows process-integrity telemetry: WDM callbacks, user-mode memory scanner, versioned IOCTL ABI, and tamper-evident JSONL."
readmeQualityOk: true
url: "https://github.com/amandykovxd/anticheat"
homepage: "https://amandykovxd.github.io/anticheat/"
language: "C"
languages: ["C", "Python"]
languagePcts: [58, 34]
topics: ["anticheat", "c", "cybersecurity", "kernel-driver", "kernel-mode", "memory-integrity", "process-monitoring", "security-tools", "telemetry", "wdm"]
stars: 17
forks: 2
openIssues: 14
closedIssues: 26
watchers: 1
contributors: 3
recentReleases: 2
createdAt: "2026-07-28T10:07:20Z"
lastCommitAt: "2026-12-14T19:49:13Z"
lastReleaseAt: "2026-12-09T10:05:02Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 86
undervaluedScore: 50
maintainers: ["amandykovxd", "Bloemenstraat", "kartikbhai23"]
openGraphImageUrl: "https://opengraph.githubassets.com/c033bc0134858cea3558647c554f1a153ae3c7e3941e09ddcfdd1ae76dc9d099/amandykovxd/anticheat"
discussionCount: 6
---

# Anticheat Telemetry

Anticheat Telemetry is an MIT-licensed process-integrity sensor for Windows,
with reduced-scope macOS and Linux collectors. It watches one game process and
writes a hash-chained JSONL log that can be verified offline and shipped to a
server you run. It produces telemetry only: it does not terminate processes,
modify memory, or make enforcement decisions; its evasion limits are documented
in [`docs/adversarial-analysis.md`](https://github.com/amandykovxd/anticheat/blob/HEAD/docs/adversarial-analysis.md).

Real output of [`tools/demo.py`](https://github.com/amandykovxd/anticheat/blob/HEAD/tools/demo.py) on macOS, then a one-field edit
that `tools/verify_log.py` rejects ([`docs/demo.tape`](https://github.com/amandykovxd/anticheat/blob/HEAD/docs/demo.tape) re-records it).

## Add it to your game

Each release ships a ready-to-drop package with the collector inside. Pick your
engine, then follow the [15-minute quickstart](https://github.com/amandykovxd/anticheat/blob/HEAD/docs/indie-quickstart.md) to a
session your backend reports as `verified`.
