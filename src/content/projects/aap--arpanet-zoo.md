---
repo: "aap/arpanet-zoo"
name: "arpanet-zoo"
description: "populate an arpanet"
readmeQualityOk: true
url: "https://github.com/aap/arpanet-zoo"
language: "Python"
languages: ["Python"]
languagePcts: [81]
stars: 8
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2026-11-29T16:27:18Z"
lastCommitAt: "2026-12-22T10:38:01Z"
lastReleaseAt: "2026-12-04T00:10:53Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 69
undervaluedScore: 51
maintainers: ["aap"]
openGraphImageUrl: "https://opengraph.githubassets.com/0fb008709a3f46e94d72cb4608fed13a460f589fd80607bfa2761c14704cbc8b/aap/arpanet-zoo"
---

# arpanet-zoo

A small ARPANET of the 1970s under emulation, described in one file and run
with one command.  Eight IMPs (the original IMP program on simulated
Honeywell 316s) on the backbone of 1972-73, from SRI across the country to
MIT and BBN, carry nine hosts of six kinds:

| Host | Address | System | Hardware |
|---|---|---|---|
| BBN-TENEX (BBN-SYSTEM-C, BBNC) | IMP 49 host 3 = 241 = 361 octal | BBN TENEX 1.34.0 (1975) | KA10 with BBN pager, SA-10 and 3330s |
| SRI-AI | IMP 2 host 1 = 66 = 102 octal | SRI-AIC TENEX 1.33.23 (1975) | KA10, RP10 and RP02s |
| UTAH-20 | IMP 4 host 3 = 196 = 304 octal | TOPS-20AN Release 4 (1980) | KL10 model B, RP06, AN20 |
| ELF | IMP 49 host 1 = 113 = 161 octal | ELF-I, ISI VOICE (1974) | PDP-11/45 with an ISI IMP interface |
| LINUX | IMP 49 host 2 = 177 = 261 octal | this computer: linux-ncp | — |
| MIT-DMS, MIT-AI, MIT-ML | IMP 6 hosts 1-3 = 70, 134, 198 = 106, 206, 306 octal | ITS 1652, from [Oscar Vermeulen's ARPANET reconstruction](https://github.com/obsolescence/arpanet) (his packs, in the release with credit) | KA10, ITS options, MIT IMP interface |
