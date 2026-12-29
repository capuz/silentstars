---
repo: "AllorNothingHQ/card-hub"
name: "card-hub"
description: "Self-hosted trading card / sports card collection manager modeled after Ludex -- grading tracker, live Pokemon/Yu-Gi-Oh/Magic pricing, decks, want lists, share links, and more. Docker + Unraid ready."
readmeQualityOk: true
url: "https://github.com/AllorNothingHQ/card-hub"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [96]
stars: 5
forks: 2
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-09-07T23:05:44Z"
lastCommitAt: "2026-12-29T18:01:55Z"
lastReleaseAt: "2026-09-12T18:16:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 62
maintainers: ["aon082910", "bradsk88"]
openGraphImageUrl: "https://opengraph.githubassets.com/893c6b351440a21cc5285f932e8eb15cc2a3a211e35e2120cde377be768daf0f/AllorNothingHQ/card-hub"
---

# Card-Hub

A self-hosted collection manager for sports and trading cards (Pokemon, Magic, Yu-Gi-Oh and more). It runs on a local SQLite database with no cloud account, and every user who signs up gets their own private collection.

What it's good at:

- **Scan cards with a camera.** Use a webcam or your phone, with OCR to pull out the card text and match it against the live card databases.
- **Track what you own and want.** Statuses, grading details, set checklists and a want list.
- **Share on your terms.** Make read-only links for a card, your want list, or your whole collection.

Image: [allornothing/card-hub](https://hub.docker.com/r/allornothing/card-hub) · Source: [AllorNothingHQ/card-hub](https://github.com/AllorNothingHQ/card-hub)

## Install

**Unraid:** Add `https://github.com/aon082910/AoN-Unraid-Apps` under Apps → Settings → Template Repositories, then search for Card-Hub. Or import `unraid/card-hub.xml` through Docker → Add Container → Template.

**Docker Compose:** run `docker compose up -d --build`.
