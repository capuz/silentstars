---
repo: "Gear-I/Corrobora"
name: "Corrobora"
description: "Open-source Windows forensics framework that checks whether independent artifacts (Prefetch, EVTX, Registry, MFT) corroborate each other, with deterministic, explainable results for examiner review."
readmeQualityOk: true
url: "https://github.com/Gear-I/Corrobora"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 16
forks: 0
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 9
createdAt: "2026-06-19T21:48:45Z"
lastCommitAt: "2026-12-27T15:25:34Z"
lastReleaseAt: "2026-12-27T01:24:18Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 40
maintainers: ["Gear-I"]
openGraphImageUrl: "https://opengraph.githubassets.com/0671e9efeeee0f740604e5d5eff3614c5aee4335ee9e08a82c2d0b6b216fdd67/Gear-I/Corrobora"
---

# Corrobora

Corrobora is a Python-based digital forensics framework that checks
whether independent Windows artifacts corroborate each other.

Rather than parsing a single artifact type in isolation, Corrobora
cross-references independent evidence sources -- Windows Event Logs
(EVTX), the Registry, Prefetch, and the NTFS Master File Table (MFT)
-- and reports where they agree and where they don't: whether
Prefetch, a process-creation event, and a BAM entry hold times that fit
one run of a program; a Prefetch file whose name doesn't match its own
embedded hash; or a file whose $STANDARD_INFORMATION times are older
than its $FILE_NAME creation time, which can be a sign of backdating
(timestomping).

A missing or disagreeing artifact is reported as a discrepancy for
examiner review, not as proof of tampering. Artifacts are routinely
absent for ordinary reasons -- auditing that is off by default, log
rollover, Prefetch eviction, or an incomplete collection -- so
Corrobora states what it compared and what it found, and leaves the
interpretation to the examiner.
