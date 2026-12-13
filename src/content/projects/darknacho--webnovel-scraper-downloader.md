---
repo: "DarkNacho/WebNovel-Scraper-Downloader"
name: "WebNovel-Scraper-Downloader"
description: "Download novels as EPUB and comics as PDF from www.webnovel.com"
readmeQualityOk: true
url: "https://github.com/DarkNacho/WebNovel-Scraper-Downloader"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["epub-downloader", "light-novel", "novel-downloader", "scraper", "web-scraping", "webnovel"]
stars: 12
forks: 1
openIssues: 1
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-11-09T02:33:03Z"
lastCommitAt: "2026-12-13T18:12:20Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 83
undervaluedScore: 38
maintainers: ["DarkNacho"]
openGraphImageUrl: "https://opengraph.githubassets.com/8bbc5ebe25ef572df5f29934cb2b1f1d49c239b6d7a041d6c73b471ab13f5af3/DarkNacho/WebNovel-Scraper-Downloader"
---

# WebNovel Scraper Downloader

This project scrapes unlocked chapters from [WebNovel](https://www.webnovel.com) and compiles them into an EPUB book or a PDF for comics.

## Features

- **Scrapes Unlocked Chapters Only**: The scraper gathers every chapter you can read and skips the locked ones, wherever they are in the book; the skipped chapters are listed at the end.
- **Auxiliary Chapters**: Included, with the table of contents grouped by volume.
- **Fast**: The chapter list is read from the book's table of contents in one request, locked chapters are not even fetched, and several chapters are downloaded at the same time.
- **EPUB File Creation**: Downloaded chapters of novels into a single EPUB file.
- **PDF File Creation**: Downloaded chapters of comics into a single PDF file.

## Prerequisites

- **Python**: Ensure you have Python installed (version 3+ recommended).
- **Dependencies**: Required packages are listed in `requirements.txt`.

## Installation

Install the required packages by running:

```sh
$ pip install -r requirements.txt
```

## Usage

Run the scraper with the following command, replacing the URL with the novel's or comic's link:
