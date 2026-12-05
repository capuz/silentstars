---
repo: "seifreed/r2morph"
name: "r2morph"
description: "A metamorphic binary transformation engine based on r2pipe and radare2."
readmeQualityOk: true
url: "https://github.com/seifreed/r2morph"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["binary", "malware", "metamorphic", "obfuscation", "r2pipe", "radare2", "reverse-engineering"]
stars: 53
forks: 9
openIssues: 1
closedIssues: 5
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2025-10-06T06:54:14Z"
lastCommitAt: "2026-12-05T12:26:32Z"
lastReleaseAt: "2026-09-07T07:51:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 55
maintainers: ["seifreed"]
openGraphImageUrl: "https://opengraph.githubassets.com/905269c8698ce22bae3a59a53e354cfa01f5ede1c5982bf33c3eb8a241e45dd1/seifreed/r2morph"
---

---

## Overview

**r2morph** is a metamorphic mutation engine that applies tracked binary transformations with validation, rollback, and machine-readable reports. The `0.4.0-alpha.3` support contract is intentionally narrow: Linux ELF x86-64 is the official target. Other formats and architectures remain preview or experimental.

### Current validation — 2026-12-05

Main commit `6beecab2` passed exact-main CI run
[`47461588512`](https://github.com/seifreed/r2morph/actions/runs/47461588512)
with all 19 jobs successful. The integration suite completed 1,602 passed,
147 skipped, and two deselected tests. Windows Python 3.12 passed the native
PE ImportObfuscation preview on x86 and x86-64, and the gate requiring all PE
preview outcomes passed. These focused fixtures do not establish general PE
parity. The support matrix records 98/242 non-official cells with evidence;
144 remain without evidence.
