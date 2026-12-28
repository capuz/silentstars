---
repo: "nampara-ai/librarian"
name: "librarian"
description: "Text corpus cleaner and organizer. Local-first document parsing/copyediting/indexing pipeline. Feed it transcripts, PDFs, DOCX, images, or scans. Librarian extracts the text, cleans it with an LLM to CMOS style and punctuation standards, files each document under a Dewey-style classification, and makes the whole collection full-text searchable."
readmeQualityOk: true
url: "https://github.com/nampara-ai/librarian"
homepage: "https://nampara-ai.github.io/librarian/"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [61, 28]
stars: 48
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-05-05T18:23:31Z"
lastCommitAt: "2026-12-28T13:54:16Z"
lastReleaseAt: "2026-06-14T05:11:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 39
maintainers: ["nampara-ai", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/a0fdd443a858b800a4e8b1a97413255e209c2137b36ff3225efa447365aa3916/nampara-ai/librarian"
---

# Librarian

Librarian turns documents into searchable Markdown editions on your computer. Open a library in the Mac app, a local browser, a private Cursive Portal or the terminal. All four use the same Rust program, workspace, queue and source records. Version 0.1.0 is a development build.

The experimental branch documents its [CPU benchmarks and limits](https://github.com/nampara-ai/librarian/blob/5e01991435a0a44d0c903a0efd57cceac7e8bd2b/review/cpu-recheck/README.md) and [supervised review protocol](https://github.com/nampara-ai/librarian/blob/5e01991435a0a44d0c903a0efd57cceac7e8bd2b/review/teacher-trial/PILOT.md). Those measurements cover the standalone parser on the hardware named in that report. Studio and packaged builds need their own checks.

See the [December 2026 parser comparison](https://github.com/nampara-ai/librarian/blob/HEAD/docs/PARSER_COMPARISON.md) for local timings, scores, coverage and known omissions.
