---
repo: "xbqt/forefst"
name: "forefst"
description: "Open-source ReFS forensics (Resilient File System v3.4-v3.14): file listing, super-timeline, USN + MLog journals, deleted-file recovery, snapshots plus a byte-level on-disk reference."
readmeQualityOk: true
url: "https://github.com/xbqt/forefst"
homepage: "https://xbpt.gitlab.io/forefst/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["dfir", "digital-forensic-tool", "digital-forensics", "file-system", "forensics", "forensics-analysis", "forensics-investigations", "forensics-teaching", "forensics-tool", "mlog"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-16T08:03:06Z"
lastCommitAt: "2026-12-11T19:58:07Z"
lastReleaseAt: "2026-08-30T05:16:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 28
maintainers: ["xbqt"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a38305534de1f7702bccf643a2c7d88e93065bbc673de6f9cb1626efde83506/xbqt/forefst"
---

# forefst — forensic ReFS analysis

**Forensic tools and byte-level structural documentation for Microsoft's Resilient File System (ReFS), versions 3.4 through 3.14.**

The project consists of:  
- **The ReFS format reference**, documenting the structures, attributes, main concepts like addressing or checksum mechanisms and version-specific changes. Available as plain Markdown in docs/ but above all as a website, <a href="https://xbpt.gitlab.io/forefst/" target="_blank"><strong>xbpt.gitlab.io/forefst</strong></a>.
- **The open-source forensic tool, forefst.py**, for analysing ReFS volumes, including file metadata, deleted data, journals, hard links and special files.
- **The reproducible research methodology and lab materials**, combining reverse engineering of Microsoft’s refs.sys driver with analysis of 124 ReFS disk images (97 distinct once byte-identical copies are set aside) to validate the documented structures and behaviours.
