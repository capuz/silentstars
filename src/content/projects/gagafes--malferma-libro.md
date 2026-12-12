---
repo: "gagafes/malferma-libro"
name: "malferma-libro"
description: "Free and open-source desktop ebook reader with a local library and support for OPDS catalogs"
readmeQualityOk: true
url: "https://github.com/gagafes/malferma-libro"
language: "Python"
languages: ["Python"]
languagePcts: [93]
topics: ["debian", "epub", "epub-reader", "fb2", "fb2-reader", "gnome", "gtk", "opds", "ubuntu", "xfce"]
stars: 5
forks: 1
openIssues: 1
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2026-10-18T14:35:48Z"
lastCommitAt: "2026-12-12T18:53:56Z"
lastReleaseAt: "2026-12-12T18:36:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 61
maintainers: ["gagafes", "ShrishaJ007"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1424469134/2da41a5c-8aa4-4ef6-bcb8-de2604e497bb"
discussionCount: 1
---

# Malferma Libro

Free GTK 4 ebook reader for Debian 13 and Ubuntu 24.04. Read offline, organize a local library, and download books from OPDS catalogs.

**Formats** · EPUB, MOBI (DRM-free), FB2, FB2.ZIP, TXT, PDF, DjVu, HTML, XHTML, Markdown and CBZ.

## New in 0.6

Read DRM-free MOBI files, resume the last book on startup and choose single or facing pages. Continuous text mode supports adjustable auto-scroll. Import TTF or OTF fonts, rotate scanned pages and search across nine built-in OPDS catalogs.

The interface offers 31 languages. All 30 translation catalogs cover the 527 English interface messages. See the [release notes](https://github.com/gagafes/malferma-libro/blob/HEAD/packaging/release-notes.md).

## Installation and launch

Download the DEB and `SHA256SUMS` from the [latest release]. In the download directory, replace `VERSION` with the version in the filename.

```sh
sha256sum --ignore-missing --check SHA256SUMS
sudo apt install ./malferma-libro_VERSION_all.deb
malferma-libro
```
