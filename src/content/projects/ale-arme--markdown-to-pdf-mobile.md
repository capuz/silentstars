---
repo: "ALE-ARME/markdown-to-pdf-mobile"
name: "markdown-to-pdf-mobile"
description: "Export Obsidian notes and folders to searchable PDFs on mobile & desktop, with PDF preview, page breaks, TOC, merge mode, and CLI automation"
readmeQualityOk: true
url: "https://github.com/ALE-ARME/markdown-to-pdf-mobile"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
stars: 9
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2025-12-20T09:56:31Z"
lastCommitAt: "2026-11-28T12:10:21Z"
lastReleaseAt: "2026-11-26T18:48:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 68
maintainers: ["ALE-ARME"]
openGraphImageUrl: "https://opengraph.githubassets.com/5574f837fd5e532c3ecfc242b715990e7ce8c373549575f68aed3bb878cb985c/ALE-ARME/markdown-to-pdf-mobile"
discussionCount: 1
---

# Markdown to PDF (Mobile) for Obsidian

An Obsidian plugin designed to export individual notes or entire folders of Markdown notes into PDF files directly on mobile and desktop devices.

## Features

- **Mobile & Desktop Support:** Built to work fully on-device on Android, iOS, and desktop without relying on desktop-only print APIs.
- **Live Preview Sidebar:** Adjust styling options, zoom (`-` / `100%` / `+`, `Ctrl + scroll`, or pinch-to-zoom), track live page/time progress, stop an in-flight preview render, and reload the PDF preview before generating.
- **Single-Note, Recursive Folder & Merged PDF Export:**
  - Export the currently active note from the sidebar or Command Palette.
  - Export an entire folder (including all nested subfolders) recursively as separate PDFs with live progress, elapsed timer, and a **Stop** button (safely keeping all already-saved PDFs if cancelled).
