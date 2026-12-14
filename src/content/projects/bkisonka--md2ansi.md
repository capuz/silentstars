---
repo: "bkisonka/md2ansi"
name: "md2ansi"
description: "Markdown → ANSI for the terminal: CommonMark 0.31.2 + GFM tables and LaTeX formulas, dependency-free Rust."
readmeQualityOk: true
url: "https://github.com/bkisonka/md2ansi"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-12-11T16:44:30Z"
lastCommitAt: "2026-12-14T10:04:46Z"
lastReleaseAt: "2026-12-14T08:48:04Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 38
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/36ec31cc507348098a98f4e608e5bdfe6516385256e52482e353c1a3f2e2525d/bkisonka/md2ansi"
---

# md2ansi

md2ansi turns Markdown into text for the terminal: it reads a file or standard
input, parses the markup, and prints it the way it should look on screen.
Headings stand out, lists get their markers, tables line up in columns, code is
highlighted, LaTeX formulas are drawn with Unicode characters — fractions
with a bar, roots with an overline, superscripts and subscripts — and block
diagrams from `mermaid` fences come out as drawings — whatever the
terminal can do: a sub-pixel image, dots, or line characters.

It is a single executable built from the Rust standard library alone. It needs
no interpreter, no fonts, and no graphical environment: it works over ssh, in a
pipeline, inside `less -R`, and in the built-in viewer of Midnight Commander.
If the terminal cannot do color, md2ansi notices and prints text without escape
sequences; if it cannot do even that, you still get neatly laid-out text.

[Русская версия](https://github.com/bkisonka/md2ansi/blob/HEAD/README.ru.md)
