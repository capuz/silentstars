---
repo: "guycorbaz/mybibli"
name: "mybibli"
description: "Self-hosted catalog for your home library — barcode-first (books, comics/BD, audio, films), shelves and loans, an AI agent that proposes and never writes. Runs on your NAS. FR/EN/DE/IT. Rust + HTMX, AGPL."
readmeQualityOk: true
url: "https://github.com/guycorbaz/mybibli"
homepage: "https://guycorbaz.github.io/mybibli"
language: "Rust"
languages: ["Rust"]
languagePcts: [70]
topics: ["accessibility", "agpl", "axum", "barcode-scanner", "cataloging", "docker", "foss", "htmx", "isbn", "library"]
stars: 43
forks: 2
openIssues: 13
closedIssues: 385
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-04-13T11:34:49Z"
lastCommitAt: "2026-12-29T17:37:36Z"
lastReleaseAt: "2026-05-24T22:47:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 47
maintainers: ["guycorbaz", "Baronvonbonbon"]
openGraphImageUrl: "https://opengraph.githubassets.com/662129cbe91632da1cb3d904a016ff00eb2faf8f9179049e75e5b097af4113e8/guycorbaz/mybibli"
discussionCount: 1
---

Catalogue, shelve and lend the books, comics, CDs and films of your household —<br>
a self-hosted web app that runs on your own NAS and stores every piece of data at home.

## Why mybibli

A spreadsheet tells you what you own. mybibli also tells you **where it is, who has it, and what is missing** — and you fill it mostly by scanning barcodes, not by typing.

It was built for one real household library: more than a thousand volumes of books, French comics, CDs and films. It is used there every day, and the rough edges found on those shelves are what gets smoothed out next.

## What it does

📷 **Scan, and the book fills itself in.**
Scan an ISBN or EAN barcode — with a USB scanner, the camera of a phone or a computer, or just type it — and mybibli looks the title up for you: author, publisher, cover, summary. It draws on the BnF, Google Books, the Library of Congress and Open Library for books (the BnF and Google Books for comics), with K10plus filling in classification data, MusicBrainz for CDs, and OMDb and TMDb for films (a free API key each; barcode matches there are hit-and-miss). You scan the next one while it searches.
