---
repo: "c-blake/batch"
name: "batch"
description: "Generic batch system calls for Linux"
readmeQualityOk: true
url: "https://github.com/c-blake/batch"
language: "C"
languages: ["C"]
languagePcts: [97]
stars: 26
forks: 2
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2020-06-13T11:15:07Z"
lastCommitAt: "2026-12-01T21:52:39Z"
lastReleaseAt: "2026-06-18T17:42:08Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 96
undervaluedScore: 54
maintainers: ["c-blake"]
openGraphImageUrl: "https://opengraph.githubassets.com/51f03739a4deba38b275575bffdf33e151c5bf0f347f08780a9694b2f06a0590/c-blake/batch"
discussionCount: 1
---

# batch: Generic Linux System Call Batching
Kernel <-> user crossings are expensive.  Across any such boundary (IPC / net
messages are other obvious cases), it makes sense to do as much work per
crossing as possible.  Batching is one approach.  In the Linux user-kernel
setting, privilege checking and such is already done inside system call code.
So, security implications should be confined to entry path aspects (seccomp,
audit, strace, ..) and there should be no need to restrict code uploaders to be
privileged or verify code like eBPF.  Rather than a general in-kernel execution
environment, one can get much mileage out of a deliberately bounded
data/control-flow model.  All we need is a convenient API to interpret a bounded
array of system-call instructions.  That's what this package does.  Instead of
adding yet another subsystem specific batch API like `readv`, the problem can
maybe be solved once & for all.[^1]
