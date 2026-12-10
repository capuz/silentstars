---
repo: "nobraininside/dropQbsd"
name: "dropQbsd"
description: "Compartmentalization without virtualization — Qubes-like domain isolation for BSD using native Unix users, pf, and ksh"
readmeQualityOk: true
url: "https://github.com/nobraininside/dropQbsd"
language: "Shell"
languages: ["Shell"]
languagePcts: [90]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 2
createdAt: "2026-04-17T09:52:16Z"
lastCommitAt: "2026-12-10T18:47:08Z"
lastReleaseAt: "2026-11-22T19:07:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 43
maintainers: ["nobraininside"]
openGraphImageUrl: "https://opengraph.githubassets.com/85a434686fd2bbf8cec2140094100cb3a29502e30793af58405fdda7ca39f02f/nobraininside/dropQbsd"
---

# dropQbsd

```
__     +++++     __
  \drop| Q |bsd>/ 
       +++++ 
```

**Compartmentalization without virtualization -- on the BSD family.**

Qubes-style domain isolation using native Unix users, `pf`, and `ksh`. Web, mail,
and documents run as separate users with no shared access except a policed drop
zone. No hypervisor, no VM images, no daemon.

About 6,800 lines in total, comments and blank lines excluded
(counted -- see [Recount it](#recount-it)). One person who knows shell
can read all of it in a day -- and audit it, boundaries and all, in a few.

Every script passes ShellCheck 0.11.0 -- `-s sh` for the installer, `-s ksh`
for everything else. The documented suppressions, each with its reason, are in
[SHELLCHECK_v0.4.0.md](https://github.com/nobraininside/dropQbsd/blob/HEAD/SHELLCHECK_v0.4.0.md).

Runs on 1 GB of RAM. The installer takes under a minute -- give it fifteen,
because you should read the dry-run and set the passwords deliberately. The
updater takes seconds -- give it five, because the obsolete-files report is
worth reading. No databases to restore, no daemon state to rebuild.
Zero lock-in.

For dropQbsd 0.4.0. Last reviewed: 2026-12-10.

---
