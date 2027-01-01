---
repo: "thysultan/Ally"
name: "Ally"
description: "Pronounced L-I, Ally is a programming language with semi-optional types."
readmeQualityOk: true
url: "https://github.com/thysultan/Ally"
language: "C"
languages: ["C"]
languagePcts: [97]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2018-06-05T13:16:12Z"
lastCommitAt: "2027-01-01T11:38:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 90
undervaluedScore: 67
maintainers: ["thysultan"]
openGraphImageUrl: "https://opengraph.githubassets.com/76686955c51fba52fd26be9b18d2ad752d9dca6863a75677f08d5fed80d94bb3/thysultan/Ally"
---

# Ally

Pronounced L-I, Ally is a static programming language with semi-optional types. The language draws inspiration from C, JavaScript, Swift and PHP.

## Reserved

```
dec, int, flt, str, obj, def, fun, var, nil,
true, false, null,
import, export, as,
continue, break, return, throw, keyof, typeof, sizeof, instanceof,
try, catch, finally, if, else, for, in, of, while, do, switch, case,
super, extends, await, yield, async, asm
```

## Comments

Line comments start with `//` and end at the end of the line.

```
// This is a comment.
```

Block comments can nest and span multiple lines, starting with `/*` and ending with `*/`.

```
/* multi-line
   comment. */
```

Identifiers

Similar to other programming languages. Identifiers start with a letter or underscore and may contain letters, digits, and underscores. Case is sensitive.

```
nocase
camelCase
PascalCase
_under_score
abc123
ALL_CAPS
```

---

## Boolean

Booleans values are identified by either `true` or `false`, or `!0` or `0`. Boolean operations include:
