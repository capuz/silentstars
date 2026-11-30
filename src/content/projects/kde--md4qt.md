---
repo: "KDE/md4qt"
name: "md4qt"
description: "C++ library for parsing Markdown."
readmeQualityOk: true
url: "https://github.com/KDE/md4qt"
homepage: "https://invent.kde.org/libraries/md4qt"
language: "C++"
languages: ["C++"]
languagePcts: [99]
stars: 8
forks: 2
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2024-10-09T14:43:05Z"
lastCommitAt: "2024-10-09T14:43:05Z"
status: "archived"
tags: ["funded"]
healthScore: 45
undervaluedScore: 38
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/14fbb2486b81c351e08491c3de2492c8d20872c82f6954fc5b94fbec341d093c/KDE/md4qt"
fundingLinks: ["GITHUB:https://github.com/KDE", "CUSTOM:https://kde.org/community/donations/"]
---

`md4qt` is a header-only C++ library for parsing Markdown.

`md4qt` supports CommonMark 0.31.2 Spec, and some GitHub extensions, such as
tables, footnotes, tasks lists, strikethroughs, LaTeX Math injections, GitHub's autolinks.

`md4qt` can be built with Qt6 or with ICU.

This library parses Markdown into tree structure.

* [Example](#example)
* [Benchmark](#benchmark)
* [Playground](#playground)
* [Q/A](#qa)
  * [Why another AST Markdown parser?](#why-another-ast-markdown-parser)
  * [What should I know about links in the document?](#what-should-i-know-about-links-in-the-document)
  * [What is the second argument of `MD::Parser::parse()`?](#what-is-the-second-argument-of-mdparserparse)
  * [What is an `MD::Anchor`?](#what-is-an-mdanchor)
  * [Does the library throw exceptions?](#does-the-library-throw-exceptions)
  * [Why `MD::Parser` and `MD::Document` are templates?](#why-mdparser-and-mddocument-are-templates)
  * [So, how can I use `md4qt` with `Qt6` and `ICU`?](#so-how-can-i-use-md4qt-with-qt6-and-icu)
  *…
