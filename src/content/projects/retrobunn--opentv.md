---
repo: "RetroBunn/OpenTV"
name: "OpenTV"
description: "Centigram's TruVoice text-to-speech system, rebuilt in portable C"
readmeQualityOk: true
url: "https://github.com/RetroBunn/OpenTV"
language: "C"
languages: ["C"]
languagePcts: [91]
stars: 9
forks: 4
openIssues: 2
closedIssues: 0
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2026-09-22T14:30:16Z"
lastCommitAt: "2026-11-30T14:11:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 66
undervaluedScore: 36
maintainers: ["RetroBunn"]
openGraphImageUrl: "https://opengraph.githubassets.com/f562e2a0707240211bdbf997e989b1f6c4919438b30b6c20dbbb00bbc2db920b/RetroBunn/OpenTV"
---

# OpenTV

**OpenTV** — a decompilation of the Centigram TruVoice text-to-speech system into portable C, verified byte-for-byte against the original 1995 and 1997 binaries.

TruVoice was a text-to-speech system that was originally developed by Centigram Communications Corp. as an evolution of the original Speech Plus Prose 2000 system, made famous by the late Stephen Hawking in 1985 up until his death in 2018.

Its most famous use is as the default voice in Microsoft Agent, as well as in Bonzi Buddy, but can also be heard in text-to-speech videos on YouTube that were made with Speakonia.

OpenTV is the same engine as ordinary C: no COM, no registry, no 32-bit
bridge. It builds as a command-line tool, a flat C library, an NVDA add-on
and SAPI 5 voices, at both 32 and 64 bits.
