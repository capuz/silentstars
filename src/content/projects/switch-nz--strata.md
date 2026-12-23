---
repo: "switch-nz/strata"
name: "strata"
description: "An offline, cross-platform digital forensics suite. No dependencies beyond the Python standard library."
readmeQualityOk: true
url: "https://github.com/switch-nz/strata"
homepage: "https://strata-forensics.com"
language: "Python"
languages: ["Python"]
languagePcts: [86]
topics: ["digital-forensic", "digital-forensic-tool", "digital-forensics", "digital-forensics-analysis", "digital-forensics-and-incident-response", "digital-forensics-incident-response", "hexview", "hexviewer", "python", "zero-dependencies"]
stars: 5
forks: 2
openIssues: 3
closedIssues: 65
watchers: 0
contributors: 4
recentReleases: 4
createdAt: "2026-09-15T09:36:12Z"
lastCommitAt: "2026-12-23T10:45:17Z"
lastReleaseAt: "2026-09-28T02:02:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 74
maintainers: ["switch-nz", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c92aeeb565653706702282d3e0ff561513748d85043aabc08dff3dd176098b64/switch-nz/strata"
discussionCount: 0
---

# Strata

An offline forensic image examiner. Cross-platform, no dependencies beyond
the Python standard library, and nothing it does touches the network.

Evidence is opened read-only, and every action an examiner takes is written to
a tamper-evident audit log.

*Both themes in one frame — dark above the diagonal, light below. The evidence
is a synthetic volume: every byte of it was generated for this screenshot.*

---

## Evidence it opens

**Image formats**

| Format | Notes |
|---|---|
| EWF | `.E01` and `.L01` (v1), and `.Ex01` (v2, EnCase 7+), including split segment sets; `.Lx01` (v2 logical evidence) is not read |
| Raw / dd | single-file images and split sets (`.001`, `.002`, …) |
| VMDK | flat, sparse, and stream-optimized |
| VHDX | fixed and dynamic; a differencing disk is detected and reported, not merged |
| VHD | fixed, dynamic and differencing; a differencing disk is read through its parent, which must be the exact disk it was made from |
| VDI | VirtualBox dynamic and fixed disks; a differencing or undo disk is refused, since it holds only a change from another disk |
