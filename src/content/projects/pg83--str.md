---
repo: "pg83/str"
name: "str"
description: "Fast, Z3-verified, string functions"
readmeQualityOk: true
url: "https://github.com/pg83/str"
language: "Python"
languages: ["Python"]
languagePcts: [88]
stars: 16
forks: 4
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 4
createdAt: "2026-11-02T21:55:58Z"
lastCommitAt: "2026-12-18T15:09:06Z"
lastReleaseAt: "2026-11-12T18:46:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 49
maintainers: ["pg83"]
openGraphImageUrl: "https://opengraph.githubassets.com/ee127f4a1c02efd6382f03df04d8aaa93b6a71c83f87832e9d47be636e5cfa39/pg83/str"
---

# str

Permissively licensed string and memory functions for x86-64: `memcpy`,
`memmove`, `memset`, `memcmp`, `memchr`, `strlen`, `strnlen`, `strcpy`,
`strcat`, `strcmp`, `strspn`, `strcspn`. Written in the project's kernel DSL (`.sk` — indentation-based syntax, first-class SIMD
vectors/masks, static pointer capability & refinement checker for `*mut`/`cstr`/`*T[n]`/`?*T`/`in_page`/`aligned`,
orthogonal `step` and `where` blocks, zero C preprocessor or inline asm), compiled by the project's Python compiler,
and dispatched once by `cpuid` through one table of primitives. Built on top of
these in their respective family files: `bcmp`, `bcopy`, `bzero`,
`explicit_bzero`, `mempcpy`, `strncat`, `strlcpy`, `strlcat`, `strpbrk`,
`strsep`, `strtok`, `strtok_r`, `memmem`, `strstr`. The archive is one object
and takes no name from outside (`strdup` and `strndup`, which need `malloc`,
are left to the C library); meant to be linked into a static libc in place of
its string routines.
