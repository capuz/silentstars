---
repo: "llccd/TermWrap"
name: "TermWrap"
description: "My rewrite of rdpwrap"
readmeQualityOk: true
url: "https://github.com/llccd/TermWrap"
language: "C++"
languages: ["C++"]
languagePcts: [95]
stars: 135
forks: 18
openIssues: 6
closedIssues: 6
watchers: 7
contributors: 4
recentReleases: 1
createdAt: "2022-02-05T13:47:20Z"
lastCommitAt: "2026-12-29T16:53:29Z"
lastReleaseAt: "2026-10-07T11:38:51Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 76
undervaluedScore: 38
maintainers: ["iamromulan", "llccd"]
openGraphImageUrl: "https://opengraph.githubassets.com/9b6bdf60dd09a2fe03129b5954391876e374faf6d676cb312decff25a8b27587/llccd/TermWrap"
---

# TermWrap

My rewrite of [rdpwrap](https://github.com/stascorp/rdpwrap)


## Compared to original rdpwrap

1. Integrated [RDPWrapOffsetFinder](https://github.com/llccd/RDPWrapOffsetFinder), patch offsets are automatically searched, and will survive after installing updates

2. Improved SingleUserPatch which patches all two possible locations

3. Enabled camera and USB redirection for all SKUs by additional wrap of UmRdpService

4. Enabled audio recording redirection for all SKUs by additional wrap of rdpendp.dll

5. x64, x86 (Windows 10 1809 and later) and ARM64, each with TermWrap, UmWrap and EndpWrap

6. Fails safely: when a patch cannot be found or written, nothing is changed and Remote Desktop works as stock Windows. The result is written to the Application event log

7.
