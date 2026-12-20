---
repo: "coconut2015/cookcc"
name: "cookcc"
description: "Lexer and Parser Generator"
readmeQualityOk: true
url: "https://github.com/coconut2015/cookcc"
homepage: "http://coconut2015.github.io/cookcc/"
language: "Java"
languages: ["Java"]
languagePcts: [94]
stars: 12
forks: 1
openIssues: 1
closedIssues: 42
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2015-03-16T09:38:14Z"
lastCommitAt: "2026-12-20T09:35:29Z"
lastReleaseAt: "2018-04-09T08:54:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 99
undervaluedScore: 74
maintainers: ["coconut2015"]
openGraphImageUrl: "https://opengraph.githubassets.com/f4816a9d8ddc930537385f245362b9f65d7c15ce59e53bda40760a31f7f661b4/coconut2015/cookcc"
discussionCount: 0
---

# CookCC

CookCC is a combined lexer and LALR(1) parser generator for Java.  Lexer patterns and grammar rules can be written as Java annotations right in your own code, or in XML or yacc files.  The generated lexer and parser are fast, use compact tables, and need no library at run time.

## C++ and C#

Two sister projects bring the same approach to other languages, with patterns and grammar rules written as attributes on your own methods.  Both use CookCC to compute the tables.

- [cookcc-cpp](https://github.com/coconut2015/cookcc-cpp) for C++17 and later
- [cookcc-cs](https://github.com/coconut2015/cookcc-cs) for C# with the .NET SDK 8 and later

## Status

CookCC 1.0 is in development on the `master` branch.  The current release is [0.4.3](https://github.com/coconut2015/cookcc/releases), available from Maven Central as `org.yuanheng.cookcc:cookcc:0.4.3`.
