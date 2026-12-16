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
stars: 54
forks: 9
openIssues: 1
closedIssues: 5
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-10-06T06:54:14Z"
lastCommitAt: "2026-12-16T16:23:19Z"
lastReleaseAt: "2026-09-07T07:51:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 53
maintainers: ["seifreed"]
openGraphImageUrl: "https://opengraph.githubassets.com/6d57f44eea1a3a71f6ab1e43b939d24278dcc7b8bf5d508a16ddfcaae9b32ee8/seifreed/r2morph"
---

# r2morph

r2morph applies selected, reproducible mutations to executable files and checks
the resulting binary. It uses radare2 to analyze code and can write JSON or
SARIF reports.

> **Current package:** `0.4.0-alpha.3` · **Python:** 3.12–3.15 ·
> **radare2:** 6.2.6. The supported baseline is Linux ELF x86-64.
> All 22 mutation passes are Tier 1 on that baseline. Other targets remain
> preview or experimental where the support matrix says so. See the
> [support matrix](https://github.com/seifreed/r2morph/blob/HEAD/docs/support-matrix.json) for pass, format, and architecture support.
> The Python API reports stable passes per target using the same matrix.
The ELF AArch64 `lsl x2, x2, 1` → `add x2, x2, x2` expansion profile is bounded stable for its pinned fixture. Native Linux ARM64 run [49721369749, job 153165497920](https://github.com/seifreed/r2morph/actions/runs/49721369749/job/153165497920) passed all eight expansion cases, including boundary-value and NZCV parity, exact encodings, probability-zero identity, partial-write rollback, and validator-rejection rollback.
