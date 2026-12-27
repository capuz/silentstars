---
repo: "yamz8/omaread"
name: "omaread"
description: "A book and document reader for Omarchy: PDF, EPUB, comics, Markdown and text"
readmeQualityOk: true
url: "https://github.com/yamz8/omaread"
language: "C++"
languages: ["C++", "QML"]
languagePcts: [62, 36]
stars: 78
forks: 3
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 4
recentReleases: 6
createdAt: "2026-11-21T20:36:14Z"
lastCommitAt: "2026-12-27T15:28:55Z"
lastReleaseAt: "2026-12-23T17:59:40Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 34
maintainers: ["yamz8", "davszp", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/2c9f3c199966f652d5ee1f9e5d8e32a8ad9da10f71b80968b72d8fa1092d0bb2/yamz8/omaread"
---

# Omaread

A book reader for [Omarchy](https://omarchy.org). EPUBs, comics and PDF books, read from the keyboard in your theme's colors, and opened again where you stopped.

Omaread is for reading books from start to finish. It follows the Omarchy theme and language as they change, and never changes the files it reads. Markdown and plain text open too; filling in forms and printing PDFs are left to a document viewer.

```sh
omaread open book.epub
```

There is one Omaread window. Opening another book, from a terminal or a file manager, brings that window forward with the book in it.

If you're writing a note, the new book waits until you keep the note with `Ctrl+Enter` or cancel with `Esc`.

## Reading

An EPUB is set the way the book itself sets it, from its own stylesheet: first-line indents, small capitals, centered headings, scene breaks, epigraphs, and the indented lines of poems. Its colors and typeface are left out, so every book follows the theme and your reading settings: `S` chooses serif, sans or any font installed, the text size, line spacing, column width, and ragged or justified lines. Title pages drawn in black ink take the theme's text color.
